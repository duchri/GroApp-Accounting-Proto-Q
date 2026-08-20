function renderSidebar(activeScreen){
  var c=App.state.sidebarCollapsed, nav='';
  NAV_GROUPS.forEach(function(g){
    if(g.type==='divider'){nav+='<div class="sidebar__divider"></div>';return;}
    (g.items||[]).forEach(function(item){
      var active=item.screen===activeScreen||(item.id==='rekening'&&['SCR-009','SCR-010','SCR-011','SCR-012'].includes(activeScreen)), disabled=!item.screen, cls='sidebar__nav-item'+(active?' sidebar__nav-item--active':'')+(disabled?' sidebar__nav-item--disabled':'');
      var icon=SIDEBAR_ICON[item.icon]||'';
      if(c){
        nav+='<div class="'+cls+' sidebar__nav-icon-only"'+(item.screen?' onclick="App.navigate(\''+item.screen+'\')"':' title="Segera tersedia"')+'><span class="sidebar__nav-icon">'+icon+'</span><div class="sidebar__tooltip">'+item.label+'</div></div>';
      }else{
        nav+='<div class="'+cls+'"'+(item.screen?' onclick="App.navigate(\''+item.screen+'\')"':' title="Segera tersedia"')+'><span class="sidebar__nav-icon">'+icon+'</span><span class="sidebar__nav-label">'+item.label+'</span></div>';
      }
    });
  });
  if(c){
    return '<aside class="sidebar sidebar--collapsed"><div class="sidebar__top sidebar__top--c"><div class="sidebar__logo-c"><span class="sidebar__logo-icon">'+ICON['groapp-logo']+'</span></div><button class="sidebar__icon-btn" title="Cari">'+ICON.search+'</button></div><div class="sidebar__body sidebar__body--c">'+nav+'</div><div class="sidebar__footer sidebar__footer--c"><div class="workspace-switcher-badge"><div class="workspace-switcher__logo">PK</div></div></div><button class="sidebar__toggle-btn sidebar__toggle-btn--c" onclick="App.toggleSidebar()" aria-label="Expand">'+ICON['sidebar-expand']+'</button></aside>';
  }
  var role=App.getRoleDisplay();
  return '<aside class="sidebar"><div class="sidebar__top"><div class="sidebar__brand"><span class="sidebar__brand-icon">'+ICON['groapp-logo']+'</span><span class="sidebar__app-name">GroApp Accounting</span></div><div class="sidebar__search"><span class="sidebar__search-icon">'+ICON.search+'</span><input placeholder="Cari disini..."></div></div><div class="sidebar__body">'+nav+'</div><div class="sidebar__footer"><div class="workspace-switcher"><div class="workspace-switcher__logo">PK</div><div class="workspace-switcher__info"><div class="workspace-switcher__name">Perusahaan Kopi Nusantara</div><div class="workspace-switcher__role">'+role[1]+'</div></div><span class="workspace-switcher__chevron">'+ICON['chevron-up-down']+'</span></div></div><button class="sidebar__toggle-btn" onclick="App.toggleSidebar()" aria-label="Collapse">'+ICON['sidebar-collapse']+'</button></aside>';
}
function renderHeader(screenId){
  var meta=SCREEN_META[screenId]||{title:'GroApp Accounting',breadcrumbs:[{label:'Beranda',href:null}]}, b=meta.breadcrumbs||[];
  var back=b.length>1?'<button class="header-bar__back-btn" onclick="App.goBack()">'+ICON.back+'</button>':'<button class="header-bar__back-btn" onclick="App.navigate(\'SCR-001\')">'+ICON.back+'</button>';
  var bh='<nav class="header-bar__breadcrumb">'+b.map(function(x,i){var sep=i?'<span class="header-bar__breadcrumb-sep">/</span>':'';return sep+(x.href?'<a onclick="App.navigate(\''+x.href+'\')">'+x.label+'</a>':'<span class="header-bar__breadcrumb-current">'+x.label+'</span>');}).join('')+'</nav>';
  var r=App.getRoleDisplay(), ini=r[0].split(' ').map(function(x){return x[0]}).slice(0,2).join('').toUpperCase();
  return '<header class="header-bar"><div class="header-bar__left">'+back+'<div class="header-bar__title-block"><div class="header-bar__title">'+meta.title+'</div>'+bh+'</div></div><div class="header-bar__actions"><button class="header-icon-btn" title="Notifikasi">'+ICON.bell+'<span class="header-icon-btn__badge"></span></button><button class="header-profile-btn"><span class="header-profile-btn__avatar">'+ini+'</span><span>'+r[1]+'</span></button></div></header>';
}
