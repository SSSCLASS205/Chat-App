this._hd=this._hd||{};(function(_){var window=this;
try{
_.K8=[1,4];_.FRu=function(a){this.Ga=_.n(a)};_.B(_.FRu,_.t);_.FRu.prototype.getUrl=function(){return _.Cza(this,1,_.K8)};_.FRu.prototype.Cc=function(){return _.Bj(this,1,_.K8)};_.L8=[1,2,3,4,5];_.M8=function(a){this.Ga=_.n(a)};_.B(_.M8,_.t);
}catch(e){_._DumpException(e)}
try{
var GRu;GRu=[3,4];_.HRu=function(a){this.Ga=_.n(a)};_.B(_.HRu,_.t);var IRu=function(a){this.Ga=_.n(a)};_.B(IRu,_.t);IRu.prototype.clearValue=function(){return _.ci(this,GRu)};IRu.prototype.getName=function(){return _.Cf(this,1)};IRu.prototype.If=function(a){return _.Bf(this,1,a)};IRu.prototype.Fi=function(){return _.Aj(this,1)};var JRu,KRu,LRu,NRu;JRu=/@{[A-Z_0-9]+}/;KRu=/%{[A-Z_0-9]+}/;LRu=function(a){a=a===void 0?[]:a;this.ka=new Map;this.ka=a.reduce(function(b,c){b.set(c.name,c.value);return b},new Map)};_.MRu=function(){var a,b;return new LRu([{name:"CURRENT_URL",value:_.Kt().toString()},{name:"CURRENT_TIME",value:Date.now().toString()},{name:"CURRENT_QUERY",value:(a=_.Kt().get("q"))!=null?a:""},{name:"CURRENT_AUTHUSER",value:(b=_.Kt().get("authuser"))!=null?b:""}])};
NRu=function(a,b){if(!JRu.test(b)&&!KRu.test(b))return b;if(b.length<=3)throw Error("Ku`"+b);var c=b.substring(2,b.length-1);if(!a.ka.has(c))throw Error("Lu`"+b);var d;return(d=a.ka.get(c))!=null?d:""};
_.ORu=function(a,b,c){var d=new URL(NRu(a,_.Cf(b,1)));_.Jf(b,IRu,2,_.Kf()).forEach(function(e){var f=_.wi(e,1),g="";switch(_.ii(e,GRu)){case 3:g=NRu(a,_.Cza(e,3,GRu));break;case 4:g=_.ORu(a,_.dg(e,_.HRu,4,GRu),c)}e=g;if(f&&e)switch(f){case "/":d.pathname=e;break;case "#":d.hash=e;break;default:d.searchParams.append(f,e)}});return d.toString()};
}catch(e){_._DumpException(e)}
try{
_.eDj=_.Mc("HFecgf",[]);
}catch(e){_._DumpException(e)}
try{
_.w("HFecgf");
var PRu=[1,3],QRu=function(a){this.Ga=_.n(a)};_.B(QRu,_.t);var RRu=function(a){this.Ga=_.n(a)};_.B(RRu,_.t);var SRu=[2,6];_.TRu=function(){_.$n.call(this);this.ka=_.MRu()};_.B(_.TRu,_.ao);_.TRu.Ia=function(){return{}};_.TRu.prototype.NK=function(){return 1};
_.TRu.prototype.handleAction=function(a){if(_.ii(a,_.L8)!==1)throw Error("Qu`"+_.TRu.name+"`"+_.ii(a,_.L8));if(!_.dg(a,_.FRu,1,_.L8).getUrl()){var b=_.dg(a,_.FRu,1,_.L8);_.dg(b,_.HRu,4,_.K8)}a=_.dg(a,_.FRu,1,_.L8);a:switch(_.ii(a,_.K8)){case 4:b=this.ka;var c=_.dg(a,_.HRu,4,_.K8);b=_.ORu(b,c,b.ka);break a;case 1:b:{switch(_.ii(a,SRu)){case 2:var d=_.dg(a,RRu,2,SRu);b=new URL(a.getUrl());switch(_.sg(d,2)){case 1:b.searchParams.append("continue",_.Kt().toString());break;case 2:var e;c=(e=_.qg(d,3))!=
null?e:_.wi(d,4);e=b.searchParams;d=e.append;var f=new URL(_.Kt().toString());c&&(f.searchParams.append("ptid",String(c)),f.searchParams.append("ptt",(8).toString()),f.searchParams.append("fpts",Date.now().toString()),f.searchParams.append("noiga","1"));c=f.toString();d.call(e,"continue",c)}b=b.toString();break b;case 6:f=_.dg(a,QRu,6,SRu);b=document.getElementById("YUIDDb");if(!b)throw Error("Mu");b=new _.qn(b.getAttribute("data-spl"));c=new URL(_.Oi(a,1,_.K8));if(c.pathname!=="/setprefs")throw Error("Nu`"+
c.toString());e=c.searchParams;d=e.append;c:switch(_.ii(f,PRu)){case 3:var g=_.MRu();f=_.dg(f,_.HRu,3,PRu);f=_.ORu(g,f,g.ka);break c;case 1:f=_.Kt().toString();break c;default:throw Error("Pu`"+_.ii(f,PRu));}d.call(e,"prev",f);if(!_.Cn(b,"sig"))throw Error("Ou");c.searchParams.append("sig",_.Cn(b,"sig"));c.hostname=_.Kt().toString().split("://")[1].split("/")[0];b=c.toString();break b}b=_.Cza(a,1,_.K8)}break a;default:throw Error("Ru`"+_.ii(a,_.K8));}c={target:"_blank"};switch(_.Wi(a,3)){case 1:c.target=
"_self";break;default:c.target="_blank"}_.jo(b,c)};_.co(_.eDj,_.TRu);
_.z();
}catch(e){_._DumpException(e)}
try{
_.jDj=_.Mc("yyxiGc",[_.Fo]);
}catch(e){_._DumpException(e)}
try{
_.iDj=_.Mc("hQIH5d",[_.V_a]);
}catch(e){_._DumpException(e)}
try{
_.hDj=_.Mc("XfW9Le",[_.iq]);
}catch(e){_._DumpException(e)}
try{
_.gDj=_.Mc("hdlkQc",[_.T_a]);
}catch(e){_._DumpException(e)}
try{
_.fDj=_.Mc("FZSjO",[_.eDj]);
}catch(e){_._DumpException(e)}
try{
_.w("FZSjO");
_.URu=function(a){_.$n.call(this);this.ka=new Map;this.ovb=a.service.ovb;this.ka.set(2,_.jDj);this.ka.set(4,_.hDj);this.ka.set(3,_.iDj);this.ka.set(5,_.gDj)};_.B(_.URu,_.ao);_.URu.Ia=function(){return{service:{ovb:_.TRu}}};_.URu.prototype.handle=function(a,b){if(_.ii(a,_.L8)===1)this.ovb.handleAction(a);else{var c=this.ka.get(_.ii(a,_.L8));if(!c)throw Error("Su`"+_.ii(a,_.L8));_.Sf(this,{service:{uJc:c}}).then(function(d){return d.service.uJc.handleAction(a,b)})}};_.co(_.fDj,_.URu);
_.z();
}catch(e){_._DumpException(e)}
try{
_.DM=function(a){this.Ga=_.n(a)};_.B(_.DM,_.t);_.DM.prototype.rb="K7Hh0b";
}catch(e){_._DumpException(e)}
try{
_.fkf=function(a){this.Ga=_.n(a)};_.B(_.fkf,_.t);_.fkf.prototype.rb="LccoZe";
}catch(e){_._DumpException(e)}
try{
var EKf=function(a){this.Ga=_.n(a)};_.B(EKf,_.t);var FKf=function(a){this.Ga=_.n(a)};_.B(FKf,_.t);FKf.prototype.x7=function(){return _.Sh(this,EKf,1)};_.PN=function(a){this.Ga=_.n(a,9)};_.B(_.PN,_.t);_.PN.prototype.getContent=function(){return _.u(this,FKf,8)};_.PN.prototype.setContent=function(a){return _.Ub(this,FKf,8,a)};
}catch(e){_._DumpException(e)}
try{
_.Rof=function(a){this.Ga=_.n(a)};_.B(_.Rof,_.t);_.Sof=function(a){this.Ga=_.n(a)};_.B(_.Sof,_.t);
}catch(e){_._DumpException(e)}
try{
_.lkf=function(a){this.Ga=_.n(a)};_.B(_.lkf,_.t);
}catch(e){_._DumpException(e)}
try{
_.hkf=[1,5];_.ikf=function(a){return _.Dza(a,1,_.hkf)};_.jkf=function(a){return _.Dza(a,5,_.hkf)};_.BM=function(a){this.Ga=_.n(a)};_.B(_.BM,_.t);_.m=_.BM.prototype;_.m.Hfa=function(){return _.Mi(this,1,_.hkf)};_.m.BGa=function(){return _.Ej(this,1,_.hkf)};_.m.Ifa=function(){return _.Mi(this,5,_.hkf)};_.m.ina=function(){return _.Ej(this,5,_.hkf)};_.m.getVersion=function(){return _.Bi(this,2)};_.kkf=function(a){this.Ga=_.n(a)};_.B(_.kkf,_.t);_.kkf.prototype.ka=function(){return _.u(this,_.BM,1)};
_.kkf.prototype.oa=function(){return _.Bi(this,2)};
}catch(e){_._DumpException(e)}
try{
_.CM=function(a){this.Ga=_.n(a)};_.B(_.CM,_.t);
}catch(e){_._DumpException(e)}
try{
_.gkf=function(a){this.Ga=_.n(a)};_.B(_.gkf,_.t);_.gkf.prototype.getStatus=function(){return _.Bi(this,1)};_.gkf.prototype.eo=function(){return _.Dj(this,1)};
}catch(e){_._DumpException(e)}
try{
_.ASu=function(a){return _.E(a,3)};_.BSu=function(a){return _.u(a,_.Rof,3)};_.CSu=function(a){this.Ga=_.n(a)};_.B(_.CSu,_.t);_.DSu=function(a){return _.u(a,_.Sof,1)};_.CSu.prototype.rb="mdTxac";
}catch(e){_._DumpException(e)}
try{
_.IHj=_.Mc("HK6Tmb",[_.ZT,_.Nk,_.fDj]);
}catch(e){_._DumpException(e)}
try{
_.Tof=[0,_.dk,_.I,[0,_.I,1,_.I,_.J],[0,_.dk,-1],_.dk,_.J,-2];_.Uo[785]=_.Tof;_.Uof=_.Vb(233,_.lp,_.Sof);_.mp[233]=_.Tof;
}catch(e){_._DumpException(e)}
try{
var SQb=function(a){this.Ga=_.n(a)};_.B(SQb,_.t);SQb.prototype.kZ=function(){return _.wd(this,1)};_.TQb=function(a){var b=new SQb;return _.Yi(b,1,a)};_.ax=function(a){this.Ga=_.n(a)};_.B(_.ax,_.t);_.VQb=function(a,b){return _.ni(a,1,_.UQb,b)};_.UQb=[1,2];
}catch(e){_._DumpException(e)}
try{
_.w("HK6Tmb");
var FSu=!!(_.vh[38]&256);var HSu=function(a){_.A.call(this,a.Ta);this.ka=a.controller.Mw;this.Qb=a.service.Qb;this.Nx=a.service.Nx;this.PQ=a.jsdata.PQ;this.qc=null;FSu&&GSu(this)};_.B(HSu,_.A);HSu.Ia=function(){return{controller:{Mw:{jsname:"bRRVV",Jb:_.$T}},service:{Qb:_.fu,Nx:_.URu},jsdata:{PQ:_.CSu}}};
HSu.prototype.wa=function(a){switch(a.data.dgdt){case 1:case 4:case 2:case 3:var b=_.DSu(this.PQ);b=_.lg(b,6,ISu(2));b=_.Fd(b,4);b=_.bu(new _.np,(new _.lp).hb(_.Uof,b));_.sp(_.lwb(_.pp(this.Qb.ka(),JSu(this,a)),this.Ha().el()),b).log(!0)}this.Ha().hide()};
HSu.prototype.oa=function(a){var b=a.data;if(b.GO!==3){var c=a.data;if(c.GO!==4){var d=_.DSu(this.PQ).clone();c=_.lg(d,6,ISu(c.GO));c=_.Fd(c,4);c=_.bu(new _.np,(new _.lp).hb(_.Uof,c));_.sp(_.pp(this.Qb.ka(),JSu(this,a)),c).log(!0)}}switch(a.data.GO){case 1:this.ka.recordAccept();break;case 2:this.ka.recordDismissal();break;case 4:this.ka.wac();break;case 3:this.ka.xac();break;default:_.ASu(_.BSu(_.DSu(this.PQ)))}if(b.Eza)try{this.Nx.handle(b.Eza,_.u(this.PQ,_.PN,3))}catch(e){}b.Eza&&_.rg(b.Eza,6)||
(this.Ha().hide(),_.lwb(this.Qb.ka(),this.Ha().el()).log(!0),b.GO===2&&(a=_.VQb(new _.ax,_.TQb(Number(_.ASu(_.BSu(_.DSu(this.PQ)))))),_.uf(document,"ZUAQIc",{Tp:a})))};
var ISu=function(a){switch(a){case 1:return 1;case 2:return 2;case 3:return 0;default:return 0}},JSu=function(a,b){var c=b.data;_.ASu(_.BSu(_.DSu(a.PQ)));if(c.IUa&&_.Ce(c.IUa,"ved"))return c.IUa;b=b.targetElement.el();if(_.Ce(b,"ved"))return b;switch(c.GO){case 1:return a.Na("V1KDJb").el();case 2:return a.Na("vnjJrc").el();default:return a.Ha().el()}},GSu=function(a){var b,c;_.oe(function(d){switch(d.ka){case 1:return b=!1,_.jh(d,2),d.yield(navigator.storage.getDirectory(),4);case 4:_.lh(d,3);break;
case 2:_.mh(d),b=!0;case 3:c=_.ASu(_.BSu(_.DSu(a.PQ))),navigator.sendBeacon("/gen_204?ei="+google.kEI+"&atyp=i&sp_pids="+c+"&ct=sp_pm&cad="+(b?"1":"0"),""),_.ih(d)}})};HSu.prototype.Aa=function(){var a=_.DSu(this.PQ);a=_.Fd(a,4);a=_.bu(new _.np,(new _.lp).hb(_.Uof,a));_.sp(_.cgb(this.Qb.ka(),this.Ha().el()),a).log(!0);var b;((b=_.u(this.PQ,_.PN,3))==null?void 0:_.Bi(b,6))===2&&this.ka.recordImpression();_.rw(new _.FKb,"pbrt")};_.L(HSu.prototype,"nl3Tdb",function(){return this.Aa});
_.L(HSu.prototype,"uRTk8e",function(){return this.oa});_.L(HSu.prototype,"MHnLye",function(){return this.wa});_.Fr(_.IHj,HSu);
_.z();
}catch(e){_._DumpException(e)}
try{
_.KSu=function(a){this.Ga=_.n(a)};_.B(_.KSu,_.t);_.KSu.prototype.rb="fXexJ";
}catch(e){_._DumpException(e)}
try{
_.zLj=_.Mc("Jlf2lc",[]);
}catch(e){_._DumpException(e)}
try{
_.w("Jlf2lc");
var LSu=function(a){_.A.call(this,a.Ta);this.Cta=a.jsdata.Cta};_.B(LSu,_.A);LSu.Ia=function(){return{jsdata:{Cta:_.KSu}}};LSu.prototype.ka=function(){this.trigger("dBhwS");this.trigger("loREK",{Eza:_.u(this.Cta,_.M8,2),GO:_.Bi(this.Cta,1)})};_.L(LSu.prototype,"UEmoBd",function(){return this.ka});_.Fr(_.zLj,LSu);
_.z();
}catch(e){_._DumpException(e)}
})(this._hd);
// Google Inc.
