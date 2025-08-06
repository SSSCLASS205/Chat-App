this._hd=this._hd||{};(function(_){var window=this;
try{
_.S_c=_.Mc("P10Owf",[_.Nk]);
}catch(e){_._DumpException(e)}
try{
_.w("P10Owf");
var eD=function(a){_.A.call(this,a.Ta);this.ka=this.getData("cmep").Lb();this.Qb=a.service.Qb;this.data=a.Wf.uB};_.B(eD,_.A);eD.Ia=function(){return{service:{Qb:_.fu},Wf:{uB:_.sC}}};eD.prototype.Aa=function(){_.rp(this.Qb.ka(),this.Ha().el(),1).log(!0)};eD.prototype.wa=function(a){a=a.data?_.Sa(_.dc(_.sC,a.data),_.FTc):new _.sC;T_c(this,a)};eD.prototype.oa=function(a){T_c(this,a.data)};
var T_c=function(a,b){var c;(b==null?0:b.Op())&&((c=a.data)==null?0:c.Op())&&(b==null?void 0:b.Op())!==a.data.Op()||_.rp(a.Qb.ka(),a.Ha().el(),2).log(!0)};eD.prototype.Ka=function(a){_.pp(this.Qb.ka(),a.yb.el()).log(!0);_.uf(document,"cuv2qb")};eD.prototype.Fa=function(a){_.pp(this.Qb.ka(),a.yb.el()).log(!0);if(this.ka){var b;_.uf(document,"kq2wxf",(b=this.data)==null?void 0:b.yc())}else _.uf(document,"w8f1fc",this.data)};_.L(eD.prototype,"kEOk4d",function(){return this.Fa});
_.L(eD.prototype,"fT3Ybb",function(){return this.Ka});_.L(eD.prototype,"hRwSgb",function(){return this.oa});_.L(eD.prototype,"s5CUif",function(){return this.wa});_.L(eD.prototype,"MlP2je",function(){return this.Aa});_.Fr(_.S_c,eD);
_.z();
}catch(e){_._DumpException(e)}
try{
_.ZTc=_.Mc("gSZvdb",[]);
}catch(e){_._DumpException(e)}
try{
_.w("gSZvdb");
var $Tc=function(a){_.A.call(this,a.Ta);this.oa=this.getData("cmep").Lb();this.data=a.jsdata.uB;this.Aa=this.Ha().el().getAttribute("data-dccl")==="true"};_.B($Tc,_.A);$Tc.Ia=function(){return{jsdata:{uB:_.sC}}};$Tc.prototype.ka=function(){if(this.Aa)return!0;aUc(this);return!1};$Tc.prototype.wa=function(a){_.Ub(this.data,_.kC,14,a.data);aUc(this)};
var aUc=function(a){_.Tu(a.Ha().el());_.YTc("fs");a.oa?_.uf(document,"qjLxRc",a.data.yc()):_.uf(document,"kPzEO",a.data);a.trigger("Etf12d",a.data);_.uf(window.document.body,"wjOG7e");a.trigger("ZvRO4b");a.trigger("r4FAn")};_.L($Tc.prototype,"yM1YJe",function(){return this.wa});_.L($Tc.prototype,"i5KCU",function(){return this.ka});_.Fr(_.ZTc,$Tc);
_.z();
}catch(e){_._DumpException(e)}
try{
_.w("WlNQGd");
var z$b;z$b=function(a,b,c){this.trigger=a;this.pdc=b;this.bJ=c};_.Cy=function(a){_.A.call(this,a.Ta);this.Aa=null;this.Fa=[];this.oa=null;this.prefix="";this.Esa=[].concat(_.Nd(a.controllers.Esa),_.Nd(a.controllers.ltd),_.Nd(a.controllers.TPc));this.menu=this.Ha().el();this.Ra=_.BEa(this.menu)==="listbox";this.Oa=new _.kr(this.Ua,1E3,this);_.Tg(this,this.Oa);A$b(this)};_.B(_.Cy,_.A);
_.Cy.Ia=function(){return{controllers:{Esa:{jsname:"NNJLud",Jb:_.Qf},ltd:{jsname:"hgDUwe",Jb:_.Qf},TPc:{jsname:"tqp7ud",Jb:_.Qf}}}};_.Cy.prototype.Xa=function(){return this.oa};_.Cy.prototype.ka=function(){var a=this,b=[].concat(_.Nd(this.Ib("NNJLud").toArray())).filter(function(d){return!Dy(a,d).f4a()}),c=_.xo(this,"tqp7ud").el();c&&b.push(c);return b};_.Cy.prototype.ob=function(){return this.Esa};_.Cy.prototype.Ua=function(){this.prefix=""};
var A$b=function(a){var b=a.ka();_.Oa(b,function(c){var d=Dy(a,c);if(d.isSelected()&&d.isEnabled())switch(d.getType()){case 2:B$b(a);d.Qn(!0);a.Aa=c;break;case 3:d.Qn(!0);a.Fa.push(c);break;default:d.Qn(!1)}else d.Qn(!1)},a);b=b[0];Dy(a,b).h9a()&&b.setAttribute("tabindex","0")};
_.Cy.prototype.Ma=function(){for(var a=_.Ua(this.ka()),b=a.next();!b.done;b=a.next()){b=Dy(this,b.value);if(b.isSelected()&&b.isEnabled())switch(b.getType()){case 2:B$b(this);break;case 3:this.Fa.pop();break;case 1:case 7:case 6:case 4:case 5:case 10:break;default:b.getType()}b.Qn(!1)}C$b(this,null)};var B$b=function(a){a.Aa&&(Dy(a,a.Aa).Qn(!1),a.Aa=null)},Dy=function(a,b){return a.Esa.find(function(c){return c.Ha().el()===b})},D$b=function(a,b){return!!a.ka().find(function(c){return c===b})};
_.Cy.prototype.wa=function(a,b){b=b===void 0?!1:b;D$b(this,a)&&E$b(this,a,b)};
var E$b=function(a,b,c){var d=Dy(a,b);if(d.isEnabled()){C$b(a,b);switch(d.getType()){case 2:var e=a.Aa!==b;e&&(B$b(a),a.Aa=b,d.Qn(!0));F$b(a,d,e,c);break;case 3:e=!d.isSelected();d.Qn(e);e?a.Fa.push(b):_.Ea(a.Fa,b);F$b(a,d,!0,c);break;case 5:a=a.Ha().el();_.rf(a,"LyWNEf");break;case 11:c=a.Ha().el();a={trigger:b,mKc:a.ka()};_.rf(c,"pjqKnd",a);break;default:F$b(a,d,!1,c)}d.isSelected()}},F$b=function(a,b,c,d){a=a.Ha().el();_.rf(a,"mMf61e",new z$b(b,c,d))};_.m=_.Cy.prototype;_.m.Rs=function(){return this.Aa};
_.m.C_c=function(){return this.Fa};_.m.tZc=function(){return this.oa};_.m.M0c=function(){var a=this.Rs();return a?Dy(this,a).getContent():""};_.m.VWb=function(){var a=this.ka()[0];return a?this.getElementToFocus(a):null};_.m.RZc=function(a){a=a===void 0?!1:a;var b=this.Rs();b&&this.Ra?a=b:a?a=(a=_.wa(this.ka()))?this.getElementToFocus(a):null:a=this.VWb();return a};
_.m.getElementToFocus=function(a){var b=Dy(this,a);if(b.getType()!==6&&b.getType()!==10)return a;b=(new _.Mg([a])).find("*").toArray();return(a=[a].concat(b).find(function(c){return _.jf(c)&&_.Dm(c)&&(c.getAttribute("role")==="menuitem"&&c.hasAttribute("tabindex")||_.am(c))}))?a:null};_.m.SFa=function(a){a&&!D$b(this,a)||C$b(this,a)};
var C$b=function(a,b,c){c=c===void 0?!1:c;if(b){var d=Dy(a,b);if(!d.isEnabled()&&c)return;d.rFb(!0);d.h9a()&&b.setAttribute("tabindex","0")}else a.menu.setAttribute("tabindex","0"),a.menu.focus();a.oa!==b&&a.oa&&(c=Dy(a,a.oa),c.h9a()&&a.oa.setAttribute("tabindex","-1"),c.rFb(!1));a.oa=b},G$b=function(a){a=a.targetElement;for(var b,c;a.el()!=null&&((b=a.el())==null?void 0:b.tagName)!=="G-MENU-ITEM"&&((c=a.el())==null?void 0:c.tagName)!=="G-MENU";)a=a.parent();var d;return((d=a.el())==null?void 0:d.tagName)===
"G-MENU-ITEM"?a.el():null};_.m=_.Cy.prototype;_.m.m5c=function(a){var b=G$b(a);if(b){var c=a.event;(c=c?c.which||c.keyCode:null)&&c===32?this.Ei(a):E$b(this,b,!0)}};_.m.Aoc=function(){this.oa===null&&C$b(this,this.ka()[0])};_.m.Boc=function(){var a=this.Ha().el();_.rf(a,"OVY1kd")};_.m.Coc=function(){var a=this.Ha().el();_.rf(a,"nunXZ");C$b(this,null)};_.m.w5c=function(a){(a=G$b(a))&&C$b(this,a,!0)};
_.m.Ei=function(a){var b=a.event;if(!b||b.ctrlKey||b.metaKey||b.shiftKey||b.altKey)return!1;var c=b.which||b.keyCode,d=!1;if(c===27)return!0;if(c===40||c===38){var e=this.oa,f=this.ka();e=c===38?e===f[0]:e===f.pop();if(!this.Ra||!e){c=40===c;e=H$b(this,c);var g;c=(g=c?e.shift():e.pop())!=null?g:null;C$b(this,c);this.Ka(this.oa)}}else if(c===13||c===32&&!this.prefix)this.oa&&(d=Dy(this,this.oa).getType()===6||Dy(this,this.oa).getType()===10,E$b(this,this.oa,!0));else if(_.aFa(c))this.Oa.start(),g=
String.fromCharCode(c),this.prefix===g?g=I$b(this,!0):(this.prefix+=g,g=I$b(this,!1)),g&&(C$b(this,g),this.Ka(this.oa));else return!1;if(a.yb.el().contains(b.target)){var h;(h=b.stopPropagation)==null||h.call(b);if(!d){var k;(k=b.preventDefault)==null||k.call(b)}}return!1};
var I$b=function(a,b){return(b?H$b(a,!0):a.ka()).find(function(c){return Dy(a,c).isEnabled()?(c=Dy(a,c).getContent(),_.jaa(c,a.prefix)):!1})},H$b=function(a,b){var c=a.oa,d=a.ka().filter(function(e){return _.Dm(e)});c===null&&(a.menu.getAttribute("tabindex")==="0"||d.length>0&&d[0].getAttribute("tabindex")==="0")&&(c=b?_.wa(d):d[0]);c&&(a=d.findIndex(function(e){return c===e}),d=_.Tfb(d,b?-a-1:-a),a=d.findIndex(function(e){return c===e}));return d};
_.Cy.prototype.Ka=function(a){a&&(this.Sa(a),(a=this.getElementToFocus(a))&&a.focus())};
_.Cy.prototype.Sa=function(a,b){if(a){var c=_.zm(this.menu);if(c.height<this.menu.scrollHeight){var d=this.menu.getBoundingClientRect().top,e=_.zm(a);d=a.getBoundingClientRect().top-d;var f=e.height/2;d<f?this.menu.scrollTop+=d-f:d+e.height>c.height-f&&(this.menu.scrollTop+=d+e.height-c.height+f);b&&(this.menu.scrollTop+=a.getBoundingClientRect().top-this.menu.getBoundingClientRect().top-Math.floor((c.height-e.height)/2))}}};_.L(_.Cy.prototype,"uYT2Vb",function(){return this.Ei});
_.L(_.Cy.prototype,"IgJl9c",function(){return this.w5c});_.L(_.Cy.prototype,"Tx5Rb",function(){return this.Coc});_.L(_.Cy.prototype,"WOQqYb",function(){return this.Boc});_.L(_.Cy.prototype,"h06R8",function(){return this.Aoc});_.L(_.Cy.prototype,"PSl28c",function(){return this.m5c});_.L(_.Cy.prototype,"xpRsNe",function(){return this.VWb});_.L(_.Cy.prototype,"OG2qqc",function(){return this.M0c});_.L(_.Cy.prototype,"kvm28d",function(){return this.tZc});_.L(_.Cy.prototype,"mFs2Sc",function(){return this.C_c});
_.L(_.Cy.prototype,"Urwwkf",function(){return this.Rs});_.L(_.Cy.prototype,"J2hPTe",function(){return this.Ma});_.L(_.Cy.prototype,"gSmKPc",function(){return this.ob});_.L(_.Cy.prototype,"lSpRlb",function(){return this.ka});_.L(_.Cy.prototype,"mJ60jb",function(){return this.Xa});_.Fr(_.y$b,_.Cy);
_.z();
}catch(e){_._DumpException(e)}
try{
_.L$b=_.Mc("nabPbb",[_.fw]);
}catch(e){_._DumpException(e)}
try{
_.J$b=!!(_.vh[29]&8);_.K$b=!!(_.vh[29]&64);
}catch(e){_._DumpException(e)}
try{
_.w("nabPbb");
var M$b=!!(_.vh[12]&512);var N$b=function(a){_.A.call(this,a.Ta);this.ka=a.controller.Nn.Na("xl07Ob").el();this.menu=_.yo(a.controller.Nn,"xl07Ob");this.button=_.xo(a.controller.Nn,"LgbsSe");this.popup=a.controller.Nn;this.oa=_.yg(this.getData("ffp"),!1)};_.B(N$b,_.A);N$b.Ia=function(){return{controller:{Nn:{jsname:"V68bde",Jb:_.hw}}}};
N$b.prototype.Aa=function(a){var b=[];_.yd(this.ka)&&b.push(new _.Mn(this.ka,"show"));var c=a.data&&a.data.triggerElement;c&&_.yd(c)||(c=null);(c||b.length)&&_.Su(b,{triggerElement:c||void 0});b=_.Fl("searchform");c=this.popup.getPopup();var d=document.body.querySelector('[jsname="oEQ3x"]');M$b&&_.J$b&&(d||b)?(a=0,b?a=b.getBoundingClientRect().height-16:d&&(a=d.getBoundingClientRect().height-16),_.im(c,"position","fixed"),_.im(c,"bottom",""),a&&_.im(c,"top",a+"px")):b&&b.contains(a.targetElement.el())&&
b.classList.contains("minidiv")?(_.im(b,"z-index",1E3),_.im(c,"position","fixed"),this.popup.QFa(0,_.vg().scrollY),this.popup.reposition()):this.oa&&(_.im(_.ew(),"z-index",2001),_.im(c,"position","fixed"),_.im(c,"bottom",this.popup.oJ().getBoundingClientRect().height+"px"),_.im(c,"top",""));this.menu.then(function(e){if(e){e.Ha().qb().focus();for(var f=_.Ua(e.Esa),g=f.next();!g.done;g=f.next()){g=g.value;var h=g.Sr();if(g.isEnabled()&&_.Dm(h)){e.SFa(h);e.Ka(h);break}}}})};
N$b.prototype.wa=function(a){var b=_.Fl("searchform"),c=this.popup.getPopup();M$b&&_.J$b?(_.im(c,"position",""),_.im(c,"top","")):b&&b.contains(a.targetElement.el())?(_.im(b,"z-index",""),_.im(c,"position",""),this.popup.QFa(0,0)):this.oa&&(_.im(_.ew(),"z-index",""),_.im(c,"position",""),_.im(c,"bottom",""))};_.L(N$b.prototype,"gDkf4c",function(){return this.wa});_.L(N$b.prototype,"Y0y4c",function(){return this.Aa});_.Fr(_.L$b,N$b);
_.z();
}catch(e){_._DumpException(e)}
try{
_.d$b=_.Mc("nRwWne",[]);
}catch(e){_._DumpException(e)}
try{
var x9b,D9b,L9b,w9b,Q9b,S9b,M9b,W9b,Y9b,K9b,U9b,Z9b,u9b,v9b,R9b,T9b,xy,E9b,V9b,F9b,t9b,J9b,O9b,X9b;_.s9b=function(a,b,c){_.m9b();b=b||{};b.fpstate=a;_.Ve(b,c)};
_.A9b=function(a,b){t9b++;if(window.getSelection){var c=window.getSelection();c&&c.removeAllRanges()}var d=!1,e=!1;_.Oa(a,function(g){if(g===1)_.Ze("trex")?e=!0:d=!0;else{var h=_.ff(g);if(h!==document.body){var k=g["fp-s"];k||(k=_.Rl("DIV"),g["fp-s"]=k);h?_.Ul(k,g):(h=_.ff(k))&&h.removeChild(k);document.body.appendChild(g)}_.im(g,{"margin-top":-_.uy.getHeaderPaddingHeight()+"px","margin-bottom":-_.uy.getFooterPaddingHeight()+"px"});g["fp-i"]=t9b;_.tl(g,"fp-h");_.BIb(g,"t3L5Dd")}});_.Oa(_.Xl(document.body),
function(g){if(!(u9b.has(g.tagName)||v9b.test(g.id)||g.id==="lb"||g["fp-i"]===t9b||g.hasAttribute("data-imig")))if(_.tl(g,"fp-f"),g&&g["fp-i"]>0){w9b(g);var h=g["fp-s"];h&&g&&g["fp-i"]>0&&(h.parentNode?(_.Ul(g,h),_.Wl(h)):_.Wl(g));g.parentNode!==document.body||_.rl(g,"fp-h")}else _.vl(g,"fp-h",!d),g&&g.id.startsWith("trex_")&&_.vl(g,"fp-h",!e)});var f;((f=google)==null?0:f.uh)?google.uh("fpstate"):_.Bm(document.body,"");b!==!1&&(d&&!x9b()?_.y9b():_.z9b())};
x9b=function(){var a=_.ql(document.body,"qs-i"),b=!!_.Ze("istate"),c=!!_.Ze("trex"),d=_.Ze("oshop")==="apv";return a||c||b||d};D9b=function(a){if(a===xy)return B9b;var b=_.C9b[xy+"\n"+a];return b?b:xy==="&"?B9b:(b=_.C9b["*\n"+a])?b:(b=_.C9b[xy+"\n*"])?b:B9b};
L9b=function(a){var b=E9b;b=b===1?b:b;if(F9b!==1){var c=F9b;c.style.top="";_.tl(c,"fp-c")}_.A9b([b],!1);(c=_.G9b.get(xy))&&c.xO&&c.xO.call(null);if(c=b===1?null:b)_.rl(document.body,"fp-i"),_.rl(c,"fp-c"),_.tl(c,"fp-f"),c.focus();if(_.H9b){var d=_.H9b,e=d.x,f=d.y+_.uy.getScrollTop();_.wy(e,f);c&&(d.x&&(c.style.left=""),d.y&&(c.style.top=""))}else _.I9b!==1&&(c=_.uy.getScrollTop(),_.wy(0,c));_.H9b=null;b!==1||x9b()?_.j9b||_.vja||_.uja||_.z9b():_.y9b();xy=a;F9b=b;E9b=null;J9b&&(_.Pm(J9b),J9b=null);
_.r9b();K9b();(a=_.G9b.get(a))&&a.BCa&&a.BCa.call(null)};_.y9b=function(){if(_.tja)_.vy(1);else{var a=_.Ae(document);_.ze(_.su,a.fl()).then(function(b){b&&b.isAvailable()&&b.exitBasicMode(12)})}};_.z9b=function(){if(_.tja)_.vy(3);else{var a=_.Ae(document);_.ze(_.su,a.fl()).then(function(b){b&&b.isAvailable()&&b.enterBasicMode(12)})}};w9b=function(a){_.im(a,{"margin-top":"","margin-bottom":""})};
Q9b=function(a){if(a===""){_.Ze("istate")&&_.We("istate",_.Ze("istate"),!0);var b=_.Kt().pathname();b!=="/search"&&(b=M9b(b))&&(b=_.N9b.get(b))&&(a=b.state)}a!==_.yy&&(_.yy=a,a===""||_.G9b.has(a))&&(O9b?(b=function(){return void _.P9b(a)},O9b.promise.then(b,b)):_.P9b(a))};S9b=function(a){return a&&(a=R9b.exec(a))&&a[1]?decodeURIComponent(a[1].replace(/\+/g," ")):""};M9b=function(a){return(a=T9b.exec(a))&&a[1]?decodeURIComponent(a[1].replace(/\+/g," ")):""};
W9b=function(a){a=a.hf;var b=S9b(a.newURL);if(b===_.yy){var c=S9b(a.oldURL);/#(.*&)?trex=/.test(a.oldURL)||c===b||U9b()||!V9b||(a=V9b,_.wy(a.x,a.y))}};_.P9b=function(a){if(xy==="&"&&a==="")xy=a;else if((0,_.Pn)(new X9b),a==="")Y9b(a,1),_.BIb(document.body,"ABuafc");else{xy===""&&_.BIb(document.body,"hcY69");var b=_.G9b.get(a);if(b&&(b=b.EI.call(null,xy))){_.jf(b)?Y9b(a,b):b.then(function(c){Y9b(a,c)},function(){K9b()});return}K9b()}};
Y9b=function(a,b){var c=D9b(a),d=typeof c.u$a==="function"?c.u$a(xy,a,c.lCb):c.u$a,e=b===1,f=d!==1||F9b===1?null:F9b,g=d!==0||b===1?null:b;E9b=b;_.I9b=d;V9b=_.Ol();if(f){var h=V9b;_.A9b([f,b],!1);w9b(f);_.rl(f,"fp-f");f.style.top=_.uy.getScrollTop()-h.y+"px"}g&&(_.A9b([g,F9b],!1),w9b(g),_.rl(g,"fp-f"));e&&_.tl(document.body,"fp-i");!e&&(_.j9b||_.vja||_.uja)&&_.z9b();J9b||(J9b=_.Rd(document.documentElement,"touchstart",_.EEa));_.q9b();if((e=_.G9b.get(a))&&e.onReady)try{e.onReady.call(null)}catch(l){Z9b(l);
return}d===1?_.o9b():d===0&&a!==""&&xy!==""&&(_.H9b=_.n9b(),V9b=null);try{var k=c.lCb.call(null,F9b,b)}catch(l){}k?(k.then(function(){L9b(a)},function(l){L9b(a);throw l;}),g&&_.H9b&&(b=_.H9b,b.x&&(g.style.left=-b.x+"px"),b.y&&(g.style.top=-b.y+"px"))):L9b(a)};K9b=function(){O9b&&(O9b.resolve(),O9b=null)};U9b=function(){if(_.I9b!=null){var a=_.I9b===1;if(_.H9b){if(a||E9b===1){var b=_.H9b;a=b.x;b=b.y+_.uy.getScrollTop();_.wy(a,b);return!0}}else if(a)return!0}return!1};
Z9b=function(a){_.I9b=E9b=null;_.A9b([F9b]);J9b&&(_.Pm(J9b),J9b=null);_.r9b();K9b();throw a;};u9b=new Set(["SCRIPT","STYLE"]);v9b=RegExp("^(abbl|abblt|gbbl-\\d+|gbblt-\\d+|snbc|duf3c)$");R9b=/#(?:.*&)?fpstate=([^&]*)/;T9b=/^\/?([^\/]*)/;_.G9b=new Map;_.N9b=new Map;xy="&";_.yy="&";E9b=null;V9b=null;_.H9b=null;_.C9b={};_.I9b=null;F9b=1;t9b=0;J9b=null;O9b=null;X9b=function(){this.ira=void 0;O9b=_.$d()};X9b.prototype.play=function(){return O9b?O9b.promise:Promise.resolve()};X9b.prototype.finish=function(){K9b()};
X9b.prototype.Li=function(){return 2E3};var B9b={lCb:function(){return _.Xe()},u$a:0};_.Pla(function(){_.Ue("fpstate",Q9b);_.Rd(window,"hashchange",W9b)});
}catch(e){_._DumpException(e)}
try{
var b$b;b$b=function(a){return(a=_.Ce(a,"ved"))?"ved:"+a:""};_.c$b=function(a,b,c,d){this.productId=c===void 0?"196":c;this.wa=a;this.ka=b;this.oa=d||null};
_.c$b.prototype.send=function(a,b,c){b=b===void 0?!1:b;c=c===void 0?!0:c;var d=_.Fe(a),e=d.bucket,f=d.preserveuseridentity==="true",g=d.productid||this.productId,h=d.triggerid;c&&((c=d.ved)?google.log("gf","&ved="+encodeURIComponent(c)):google.log("gf",""));f={productId:g,authuser:_.kd(_.jd("QrtxK"),0),https:document.location.protocol==="https:",enableAnonymousFeedback:!f,extractMetadataFunction:b$b,serverUri:this.oa||null,callback:function(){_.rf(a,"ZYIfFd");_.y9b()},onLoadCallback:function(){_.z9b()},
locale:_.zy()};var k={ei:google.kEI,si:this.wa,internal:this.ka};e&&(f.bucket=e);h&&(f.triggerId=h);if(google.kEXPI)if(google.kEXPI.startsWith("0,")){e=google.kEXPI.split(",").map(function(Q){return Number(Q)});h="";g=0;c=!0;for(var l=1;l<e.length;l++)if(e[l])g+=e[l],h+=g+",";else{c=!1;break}k.expi=c?h:google.kEXPI}else k.expi=google.kEXPI;b?(k.q=_.Ze("q"),k.tier=1,f.enableRating=!0):k.query=_.Ze("q");var p;typeof((p=window.google)==null?void 0:p.sss)!=="undefined"&&(k.safe_search_state=window.google.sss);
var q;typeof((q=window.google)==null?void 0:q.sso)!=="undefined"&&(k.is_safe_search_overridden=String(window.google.sso));var r;typeof((r=window.google)==null?void 0:r.ssor)!=="undefined"&&(k.safe_search_override_reason=String(window.google.ssor));var x;typeof((x=window.google)==null?void 0:x.len)!=="undefined"&&(k.len=String(window.google.len));var y;typeof((y=window.google)==null?void 0:y.mrs)!=="undefined"&&(k.mrs=String(window.google.mrs));var C;typeof((C=window.google)==null?void 0:C.dvs)!==
"undefined"&&(k.dvs=String(window.google.dvs));var F;typeof((F=window.google)==null?void 0:F.dmd)!=="undefined"&&(k.dmd=String(window.google.dmd));var G;typeof((G=window.google)==null?void 0:G.dvt)!=="undefined"&&(k.dvt=String(window.google.dvt));var K;typeof((K=window.google)==null?void 0:K.iscsc)!=="undefined"&&(k.iscsc=String(window.google.iscsc));Object.keys(d).forEach(function(Q){if(Q.startsWith("psd")){var X=Q.charAt(3).toLowerCase()+Q.substr(4);X&&(k[X]=d[Q])}});_.d9b(f,k)};
}catch(e){_._DumpException(e)}
try{
_.w("nRwWne");
var o$b=!!(_.vh[19]&1);var p$b=_.vh[19]&4?"108970":o$b?"77247":"196",q$b=!!(_.vh[19]&2),r$b=function(a){_.A.call(this,a.Ta)};_.B(r$b,_.A);r$b.Ia=_.A.Ia;r$b.prototype.ka=function(a){var b=new _.c$b(q$b,_.Y9a,p$b,"");a=a.yb.el();b.send(a)};_.L(r$b.prototype,"IevYAd",function(){return this.ka});_.Fr(_.d$b,r$b);
_.z();
}catch(e){_._DumpException(e)}
try{
_.s$b=_.Mc("fXO0xe",[_.tq,_.Eq]);
}catch(e){_._DumpException(e)}
try{
_.w("fXO0xe");
var t$b=function(a){_.A.call(this,a.Ta);this.rootElement=this.Ha().el();this.oa=_.hl(this.getData("spt"));this.Xb=a.service.location;this.kc=a.service.navigation};_.B(t$b,_.A);t$b.Ia=function(){return{service:{location:_.aw,navigation:_.Fw}}};
t$b.prototype.ka=function(){var a=a===void 0?null:a;var b=document.getElementById("YUIDDb");this.oa&&b?(_.Tu(this.rootElement,{interactionContext:1}),b=new _.qn(b.getAttribute("data-spl")),a!=null&&_.An(b,"cs",a),this.kc.ka(b.toString())):(_.Tu(this.rootElement),a=_.Cn(new _.qn(this.Xb.Kg()),"hl")||"",a=_.yn(_.An(_.An(new _.qn("/preferences"),"prev",this.Xb.Kg()),"hl",a),"appearance"),this.kc.ka(a.toString()))};_.L(t$b.prototype,"ok5gFc",function(){return this.ka});_.Fr(_.s$b,t$b);
_.z();
}catch(e){_._DumpException(e)}
})(this._hd);
// Google Inc.
