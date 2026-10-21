// Main-process-only offline seam. Normalized fixture objects are NOT a production
// wire contract. No API route or native protocol is selected here.
import { randomUUID } from 'node:crypto';
import { performance } from 'node:perf_hooks';
const codeError = code => Object.assign(new Error(code), {code});
const field = value => typeof value === 'string' && /^[A-Za-z0-9._:-]{1,128}$/.test(value);
const terminal = new Set(['ready', 'cancelled', 'failed']);
export const ADMISSION_MODEL = 'launcher-admission-v2';

// Read-only mapping of the host owner's meow-admission-v2 authority result.
// This is not a packet, API route, proof verifier, or authorization mechanism.
// Expected operation/checkpoint must come from a trusted native adapter, not IPC.
export function mapHostOutcome(context, expected, result, checkpoint) {
  const fields = ['protocol','issuer','request_id','tuple_digest','connection_id','challenge_nonce','intent_id'];
  if (!expected?.operation || !result?.operation || result.operation.protocol !== 'meow-admission-v2' || fields.some(k => typeof expected.operation[k] !== 'string' || !expected.operation[k] || result.operation[k] !== expected.operation[k])) throw codeError('result_mismatch');
  const base = {requestId:context.requestId, targetId:context.target.id};
  if (result.state === 'aborted') return {...base,state:'cancelled'};
  if (!['committed','retired'].includes(result.state)) return {...base,state:'pending'};
  if (!/^[1-9][0-9]*$/.test(result.lease_generation) || result.lease_generation !== expected.leaseGeneration || typeof result.session_id !== 'string' || !result.session_id) throw codeError('result_mismatch');
  if (result.state === 'retired') return {...base,state:'retired'};
  const exact = checkpoint?.operation && fields.every(k => checkpoint.operation[k] === expected.operation[k]);
  if (!exact || checkpoint.sessionId !== result.session_id || checkpoint.leaseGeneration !== result.lease_generation || checkpoint.proofVerified !== true || checkpoint.active !== true || checkpoint.current !== true || checkpoint.nativeReady !== true) return {...base,state:'pending'};
  return {...base,state:'bound',hostProofVerified:true,sessionBound:true,sessionActive:true,generationVerified:true};
}

export class MemoryTicket {
  #bytes; #deadline; #now;
  constructor(ticket, remainingSeconds, now = () => performance.now()) {
    if (typeof ticket !== 'string' || !/^[A-Za-z0-9]{32}$/.test(ticket) || !Number.isFinite(remainingSeconds) || remainingSeconds <= 0 || remainingSeconds > 300) throw codeError('invalid_ticket');
    this.#bytes = Buffer.from(ticket, 'ascii'); this.#now = now; this.#deadline = now() + remainingSeconds * 1000;
  }
  async use(operation) {
    if (!this.#bytes || this.#now() >= this.#deadline) {this.clear(); throw codeError('ticket_expired');}
    const copy = Buffer.from(this.#bytes);
    try {return await operation(copy);} finally {copy.fill(0);}
  }
  clear() {this.#bytes?.fill(0); this.#bytes = null;}
  toJSON() {return {redacted: true};}
}

// requestId here is a local stable correlation key, NOT the issuer-assigned
// authority operation ID. Its mapping must be supplied by the frozen v2 adapter.
// Trusted injected main-process interfaces only:
// account.admissionIdentity/withGameSession; provider.issue/query/cancel;
// adapter.available/bind/query/cancel. No renderer-supplied adapter/target/proof.
export class MaxAdmission {
  #account; #provider; #adapter; #now; #newId; #timeout; #wholeBudget; #attempt = null; #busy = null;
  constructor({account, provider, adapter, now = () => performance.now(), newId = randomUUID, operationTimeoutMs = 15000, operationBudgetMs = 45000}) {
    if (!Number.isSafeInteger(operationTimeoutMs) || operationTimeoutMs <= 0 || operationTimeoutMs > 60000) throw codeError('invalid_timeout');
    if (!Number.isSafeInteger(operationBudgetMs) || operationBudgetMs <= 0 || operationBudgetMs > 300000) throw codeError('invalid_timeout');
    this.#timeout = operationTimeoutMs;
    this.#wholeBudget = operationBudgetMs;
    this.#account = account; this.#provider = provider; this.#adapter = adapter; this.#now = now; this.#newId = newId;
  }
  view() {
    const a = this.#attempt;
    return a ? {model: ADMISSION_MODEL, phase: a.phase, requestId: a.requestId, targetId: a.target.id, outcome: a.outcome, code: a.code} : {model: ADMISSION_MODEL, phase: 'idle', outcome: 'none', code: null};
  }
  #set(a, phase, outcome = 'pending', code = null) {a.phase = phase; a.outcome = outcome; a.code = code; return this.view();}
  #sameIdentity(a) {const identity = this.#account.admissionIdentity(); return identity && identity.revision === a.revision;}
  #context(a) {return Object.freeze({model: ADMISSION_MODEL, requestId: a.requestId, target: a.target});}
  async #call(a, owner, method, extra = {}) {
    if (!this.#sameIdentity(a)) throw codeError('identity_changed');
    // Status and exact retirement use a fresh bounded cleanup context, even
    // after the caller's write budget elapsed. Never assume cancellation rolls
    // back a timed-out mutation. These are internal budgets, not wire fields.
    const write = method === 'issue' || method === 'bind';
    const remaining = this.#wholeBudget - Math.max(0, this.#now() - a.started);
    const budgetMs = write ? Math.min(method === 'bind' ? this.#wholeBudget : this.#timeout, remaining) : this.#timeout;
    if (budgetMs <= 0) throw codeError('transport_timeout');
    let timer;
    try {
      return await Promise.race([this.#account.withGameSession(session => owner[method]({...this.#context(a), budgetMs, ...extra}, session)), new Promise((_, reject) => {timer = setTimeout(() => reject(codeError('transport_timeout')), budgetMs);})]);
    } finally {clearTimeout(timer);}
  }
  #valid(a, result) {
    if (!result || result.requestId !== a.requestId || result.targetId !== a.target.id) throw codeError('result_mismatch');
    return result;
  }
  #bound(a, result) {
    this.#valid(a, result);
    if (a.cancelRequested) return false;
    if (result.state !== 'bound' || result.hostProofVerified !== true || result.sessionBound !== true || result.sessionActive !== true || result.generationVerified !== true) return false;
    if (!this.#sameIdentity(a)) throw codeError('identity_changed');
    a.ticket?.clear(); a.ticket = null; this.#set(a, 'ready', 'bound'); return true;
  }
  #unknown(a, phase, code = 'outcome_unknown') {a.ticket?.clear(); a.ticket = null; return this.#set(a, phase, 'unknown', code);}
  #fail(a, code) {a.ticket?.clear(); a.ticket = null; return this.#set(a, 'failed', code === 'identity_changed' && a.bindSent ? 'unknown' : 'rejected', code);}
  #single(operation) {
    if (this.#busy) return this.#busy;
    const pending = Promise.resolve().then(operation).catch(error => this.#fail(this.#attempt, ['identity_changed','invalid_ticket','ticket_expired','result_mismatch','proof_rejected'].includes(error.code) ? error.code : 'admission_failed'));
    this.#busy = pending.finally(() => {this.#busy = null;}); return this.#busy;
  }
  start(target) {
    if (!target || !field(target.id) || !field(target.realm) || Object.keys(target).some(k => !['id','realm'].includes(k))) return Promise.reject(codeError('invalid_target'));
    const old = this.#attempt;
    if (old && !terminal.has(old.phase)) {
      if (old.target.id !== target.id || old.target.realm !== target.realm) return Promise.reject(codeError('attempt_in_progress'));
      return this.#busy || this.resume();
    }
    if (old?.phase === 'ready') return Promise.reject(codeError('game_running'));
    const identity = this.#account.admissionIdentity();
    if (!identity) return Promise.reject(codeError('login_required'));
    if (!identity.gameReady) return Promise.reject(codeError('game_provisioning'));
    // Production default is unavailable. No ticket is issued for an absent host.
    if (this.#adapter?.available !== true || !this.#provider) return Promise.reject(codeError('game_adapter_pending'));
    const requestId = this.#newId(); if (!field(requestId)) return Promise.reject(codeError('invalid_request_id'));
    const a = this.#attempt = {requestId, target: Object.freeze({...target}), revision: identity.revision, started:this.#now(), phase: 'authenticating', outcome: 'pending', code: null, ticket: null, bindSent: false, cancelRequested: false};
    return this.#single(() => this.#issue(a));
  }
  async #issue(a) {
    this.#set(a, 'preparing'); let result; const started = this.#now();
    try {result = await this.#call(a, this.#provider, 'issue');}
    catch {try {result = await this.#call(a, this.#provider, 'query');} catch {return this.#unknown(a, 'preparing');}}
    return this.#issued(a, result, this.#now() - started);
  }
  async #issued(a, result, elapsedMs = 0) {
    this.#valid(a, result);
    if (a.cancelRequested) return this.#cancel(a);
    if (!this.#sameIdentity(a)) throw codeError('identity_changed');
    if (result.state === 'expired') return this.#fail(a, 'ticket_expired');
    if (result.state === 'cancelled') return this.#set(a, 'cancelled', 'cancelled');
    // A hash-only issuer cannot reconstruct a lost ticket. Keep request ID and
    // wait for an agreed recovery mechanism; never issue a new request blindly.
    if (result.state !== 'issued' || !result.ticket) return this.#unknown(a, 'preparing', 'issue_recovery_pending');
    const remaining = result.remainingSeconds - Math.max(0, elapsedMs) / 1000;
    if (remaining <= 0) return this.#fail(a, 'ticket_expired');
    a.ticket = new MemoryTicket(result.ticket, remaining, this.#now);
    this.#set(a, 'connecting');
    try {
      if (a.cancelRequested) return await this.#cancel(a);
      this.#set(a, 'binding'); a.bindSent = true;
      const bound = await a.ticket.use(bytes => this.#call(a, this.#adapter, 'bind', {ticket: bytes}));
      return await this.#resolve(a, bound);
    } catch (error) {
      if (['identity_changed','ticket_expired','result_mismatch'].includes(error.code)) throw error;
      // Transport errors have no trustworthy text/code. Query the same request.
      return await this.#queryBinding(a);
    } finally {a.ticket?.clear(); a.ticket = null;}
  }
  async #resolve(a, result) {
    this.#valid(a, result);
    // Cancel before observed activation must retire the exact host generation;
    // a late active/bound response cannot turn that intent into success.
    if (a.cancelRequested) return this.#cancel(a);
    if (this.#bound(a, result)) return this.view();
    this.#valid(a, result);
    if (result.state === 'bound') return this.#unknown(a, 'binding', 'host_not_ready');
    if (result.state === 'cancelled') return this.#set(a, 'cancelled', 'cancelled');
    if (result.state === 'expired') return this.#fail(a, 'ticket_expired');
    if (result.state === 'retired') return this.#fail(a, 'session_retired');
    return this.#unknown(a, 'binding');
  }
  async #queryBinding(a) {
    let result;
    try {result = await this.#call(a, this.#adapter, 'query');}
    catch {return this.#unknown(a, a.cancelRequested ? 'cancelling' : 'binding');}
    return this.#resolve(a, result);
  }
  resume() {
    const a = this.#attempt; if (!a || terminal.has(a.phase)) return Promise.resolve(this.view());
    return this.#single(async () => {
      if (a.cancelRequested) return this.#cancel(a);
      if (a.bindSent) return this.#queryBinding(a);
      const started = this.#now(); let result;
      try {result = await this.#call(a, this.#provider, 'query');} catch {return this.#unknown(a, 'preparing');}
      return this.#issued(a, result, this.#now() - started);
    });
  }
  cancel() {
    const a = this.#attempt; if (!a || terminal.has(a.phase)) return Promise.resolve(this.view());
    a.cancelRequested = true; a.ticket?.clear();
    // An in-flight bind may already have committed. Its adapter must retire the
    // exact operation; never roll back consumption or publish a late activation.
    // Once ready was already observed, stopping a game is a separate operation.
    if (this.#busy) return this.#busy.then(() => terminal.has(a.phase) ? this.view() : this.#single(() => this.#cancel(a)));
    return this.#single(() => this.#cancel(a));
  }
  async #cancel(a) {
    this.#set(a, 'cancelling'); let result;
    try {result = await this.#call(a, a.bindSent ? this.#adapter : this.#provider, 'cancel');}
    catch {return this.#unknown(a, 'cancelling');}
    this.#valid(a, result);
    if (result.state === 'cancelled') return this.#set(a, 'cancelled', 'cancelled');
    if (result.state === 'retired') return this.#set(a, 'cancelled', 'retired');
    return this.#unknown(a, 'cancelling');
  }
}
