#[derive(Debug)]
pub struct Layout {pub width:u32,pub height:u32,pub zoom:f64}

pub fn plan(screen:(u32,u32),work:(u32,u32),dpi:f64)->Layout {
    let inset=(32.0*dpi).round() as u32;
    let scale=(screen.0 as f64/1920.0).min(screen.1 as f64/1080.0)
        .min(work.0.saturating_sub(inset) as f64/1280.0)
        .min(work.1.saturating_sub(inset) as f64/720.0).max(0.01);
    Layout{width:(1280.0*scale).round().max(1.0) as u32,height:(720.0*scale).round().max(1.0) as u32,zoom:scale/dpi}
}

#[test]
fn all_resolution_families_keep_one_design_canvas() {
    for (screen,expected) in [((1920,1080),(1280,720)),((2048,1080),(1280,720)),((2560,1440),(1707,960)),((2560,1600),(1707,960)),((3840,2160),(2560,1440)),((5120,2880),(3413,1920)),((6016,3384),(4011,2256)),((7680,4320),(5120,2880)),((15360,8640),(10240,5760))] {
        for dpi in [1.0,1.25,1.5,2.0,2.5,3.0,4.0,8.0] {
            let p=plan(screen,screen,dpi);
            assert_eq!((p.width,p.height),expected,"{screen:?} @ {dpi}");
            assert!((p.width as f64/(dpi*p.zoom)-1280.0).abs()<1.0);
            assert!((p.height as f64/(dpi*p.zoom)-720.0).abs()<1.0);
        }
    }
}

#[test]
fn ultrawide_and_restricted_work_area_do_not_stretch_or_overflow() {
    let wide=plan((3440,1440),(3440,1400),1.5);
    assert_eq!((wide.width,wide.height),(1707,960));
    let restricted=plan((3840,2160),(1800,1000),2.5);
    assert!(restricted.width<=1720&&restricted.height<=920);
    assert!((restricted.width as f64/restricted.height as f64-16.0/9.0).abs()<0.002);
}
