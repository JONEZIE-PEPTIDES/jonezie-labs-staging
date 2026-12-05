(() => {
 const config=window.JONEZIE_HOME_SEASONAL;
 const mode=new URLSearchParams(location.search).get('preview-state');
 const actual=config.isActive;
 if(mode==='expired') config.isActive=()=>actual(new Date('2027-01-01T05:00:00Z'));
 if(mode==='off') config.enabled=false;
 document.documentElement.classList.toggle('december-home-active',config.isActive());
})();
