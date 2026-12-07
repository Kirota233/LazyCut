import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const installer = fs.readFileSync(new URL('../packaging/installer/setup.nsi', import.meta.url), 'utf8');

test('fresh installs default to the isolated LazyCut directory', () => {
  assert.match(installer, /^InstallDir "\$LOCALAPPDATA\\Programs\\LazyCut"$/m);
});

test('LazyCut uses isolated registry keys, install marker, and never touches XM剪辑台', () => {
  assert.match(installer, /^InstallDirRegKey HKCU "Software\\LazyCut" "InstallLocation"$/m);
  assert.match(installer, /^!define PRODUCT_KEY "Software\\LazyCut"$/m);
  assert.match(installer, /^!define UNINSTALL_KEY "Software\\Microsoft\\Windows\\CurrentVersion\\Uninstall\\LazyCut"$/m);
  assert.match(installer, /ReadRegStr \$PreviousDirectory HKCU "\$\{PRODUCT_KEY\}" "InstallLocation"/);
  assert.match(installer, /IfFileExists "\$INSTDIR\\lazycut-install\.id" checkMarker 0/);
  assert.doesNotMatch(installer, /Software\\Xiaoma\\EditingStudio/);
  assert.doesNotMatch(installer, /XM剪辑台\.lnk/);
});
