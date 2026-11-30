const SHEET_NAME = 'ShadowGym';
function setupShadowGym(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  let sh=ss.getSheetByName(SHEET_NAME); if(!sh) sh=ss.insertSheet(SHEET_NAME);
  if(sh.getLastRow()===0) sh.appendRow(['Updated','Snapshot JSON']);
  const props=PropertiesService.getScriptProperties();
  let token=props.getProperty('SHADOW_GYM_TOKEN');
  if(!token){token=Utilities.getUuid()+Utilities.getUuid();props.setProperty('SHADOW_GYM_TOKEN',token);}
  Logger.log('SHADOW_GYM_TOKEN: '+token);
  Logger.log('Sheet prepared: '+ss.getUrl());
}
function doGet(e){
  const token=(e&&e.parameter&&e.parameter.token)||'';
  if(token!==getToken()) return json({ok:false,error:'Unauthorized'});
  const sh=ensureSheet(); const last=sh.getLastRow();
  if(last<2)return json({ok:true,data:null});
  const row=sh.getRange(last,1,1,2).getValues()[0];
  return json({ok:true,data:row[1]?JSON.parse(row[1]):null,updated:row[0]});
}
function doPost(e){
  try{
    const payload=JSON.parse((e&&e.postData&&e.postData.contents)||'{}');
    if(payload.token!==getToken())return json({ok:false,error:'Unauthorized'});
    if(!payload.data||typeof payload.data!=='object')return json({ok:false,error:'Missing data'});
    ensureSheet().appendRow([new Date(),JSON.stringify(payload.data)]);
    return json({ok:true,updated:new Date().toISOString()});
  }catch(err){return json({ok:false,error:String(err)});}
}
function ensureSheet(){const ss=SpreadsheetApp.getActiveSpreadsheet();let sh=ss.getSheetByName(SHEET_NAME);if(!sh)sh=ss.insertSheet(SHEET_NAME);if(sh.getLastRow()===0)sh.appendRow(['Updated','Snapshot JSON']);return sh;}
function getToken(){return PropertiesService.getScriptProperties().getProperty('SHADOW_GYM_TOKEN')||'';}
function json(obj){return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);}
