import fs from 'node:fs';
import path from 'node:path';

// Electron safeStorage uses the current Windows user's DPAPI protection.
// Only this main-process module can decrypt saved credentials.
export class CredentialStore {
  constructor(file, encryption, authority) { this.file=file; this.encryption=encryption; this.authority=authority; }
  read() {
    try {
      if(!this.encryption.isEncryptionAvailable()) return null;
      const envelope=JSON.parse(fs.readFileSync(this.file,'utf8'));
      const data=JSON.parse(this.encryption.decryptString(Buffer.from(envelope.ciphertext,'base64')));
      if(data.authority!==this.authority||typeof data.identifier!=='string'||typeof data.password!=='string')return null;
      return data;
    } catch { return null; }
  }
  publicView() {
    const data=this.read();
    return {identifier:data?.identifier??'',rememberPassword:!!data,isAutoLogin:!!data?.isAutoLogin,hasSavedPassword:!!data};
  }
  save({identifier,password,isAutoLogin}) {
    if(!this.encryption.isEncryptionAvailable()) throw new Error('Windows 凭据加密不可用，无法记住密码。');
    const ciphertext=this.encryption.encryptString(JSON.stringify({authority:this.authority,identifier,password,isAutoLogin:!!isAutoLogin})).toString('base64');
    fs.mkdirSync(path.dirname(this.file),{recursive:true});
    const temp=this.file+'.tmp';
    fs.writeFileSync(temp,JSON.stringify({version:1,ciphertext}),{mode:0o600});
    fs.renameSync(temp,this.file);
  }
  clear(){fs.rmSync(this.file,{force:true});}
  preferences({rememberPassword,isAutoLogin}) {
    if(!rememberPassword){this.clear();return;}
    const data=this.read();if(data)this.save({...data,isAutoLogin});
  }
}
