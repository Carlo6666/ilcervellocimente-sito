(function(){
  var key='icc_metricool_consent_v1', trackerLoaded=false;
  function startMetricool(){if(trackerLoaded)return;trackerLoaded=true;var script=document.createElement('script');script.src='https://tracker.metricool.com/resources/be.js';script.onload=function(){if(window.beTracker&&typeof window.beTracker.t==='function')window.beTracker.t({hash:'a47bb1e1ff65cac7f53021c96b1fd898'});};document.head.appendChild(script);}
  function readChoice(){try{return localStorage.getItem(key)}catch(e){return null}}
  function saveChoice(choice){var previous=readChoice();try{localStorage.setItem(key,choice)}catch(e){}document.getElementById('cookie-panel').hidden=true;if(choice==='yes')startMetricool();else if(previous==='yes')window.location.reload();}
  document.addEventListener('DOMContentLoaded',function(){
    var panel=document.getElementById('cookie-panel');var choice=readChoice();if(choice==='yes')startMetricool();else if(choice!=='no')panel.hidden=false;
    document.getElementById('cookie-accept').addEventListener('click',function(){saveChoice('yes')});
    document.getElementById('cookie-reject').addEventListener('click',function(){saveChoice('no')});
    function openPrivacySettings(){panel.hidden=false;document.getElementById('cookie-accept').focus();}
    document.getElementById('cookie-settings').addEventListener('click',openPrivacySettings);
    document.getElementById('cookie-settings-footer').addEventListener('click',openPrivacySettings);
  });
})();
