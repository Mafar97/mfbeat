import * as ResEdit from 'resedit';import fs from 'fs';
// Uso: node set-icon.mjs <pasta-do-projeto-desktop>
const dir=process.argv[2]||'.';const exe=dir+'/dist/win-unpacked/MFBeat.exe';
const data=fs.readFileSync(exe);const e=ResEdit.NtExecutable.from(data,{ignoreCert:true});const res=ResEdit.NtExecutableResource.from(e);
const ico=ResEdit.Data.IconFile.from(fs.readFileSync(dir+'/build/icon.ico'));
const groups=ResEdit.Resource.IconGroupEntry.fromEntries(res.entries);
ResEdit.Resource.IconGroupEntry.replaceIconsForResource(res.entries,groups.length?groups[0].id:1,groups.length?groups[0].lang:1033,ico.icons.map(i=>i.data));
const vi=ResEdit.Resource.VersionInfo.fromEntries(res.entries)[0];
if(vi){vi.setStringValues({lang:1033,codepage:1200},{ProductName:'MFBeat',FileDescription:'MFBeat',CompanyName:'Mafar97',LegalCopyright:'Copyright (c) 2026 Mafar97',OriginalFilename:'MFBeat.exe'});vi.setFileVersion(1,0,0,0,1033);vi.setProductVersion(1,0,0,0,1033);vi.outputToResourceEntries(res.entries)}
res.outputResource(e);fs.writeFileSync(exe,Buffer.from(e.generate()));console.log('ok',groups.length)
