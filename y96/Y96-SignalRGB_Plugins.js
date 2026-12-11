export function Name() { return "Y96"; } //名称
export function Version() { return "1.1.9"; }
export function VendorId() { return 0xFF00; }
export function ProductId() { return 0x0960; }
export function Publisher() { return "Jans"; } //发布者
export function Documentation(){ return "qmk/srgbmods-qmk-firmware"; }
export function DeviceType() { return "keyboard"; }
export function Size() { return [19, 6]; }
export function DefaultPosition(){return [10, 100]; }
export function DefaultScale(){return 8.0;}
/* global
shutdownMode:readonly
shutdownColor:readonly
LightingMode:readonly
forcedColor:readonly
*/
export function ControllableParameters() {
  return [
    {
      property: "shutdownMode",
      group: "lighting",
      label: "关机模式",
      type: "combobox",
      description: "确定设备在系统关闭时的行为。'SignalRGB'将关闭设备，而'Hardware'将保持设备开启",
      values: [
        "SignalRGB", 
        "Hardware"
      ],
      default: "SignalRGB",
    },
    {
      property: "shutdownColor",
      group: "lighting",
      label: "关机颜色",
      description: "当系统或SignalRGB关闭时，灯光将显示此颜色。",
      min: "0",
      max: "360",
      type: "color",
      default: "#000000",
    },
    {
      property: "LightingMode",
      group: "lighting",
      label: "灯光模式",
      description: "确定设备的RGB来自哪里。'Canvas'将从活动效果中拉取，而'Forced'将覆盖为特定颜色",
      type: "combobox",
      values: [
        "Canvas", 
        "Forced"
      ],
      default: "Canvas",
    },
    {
      property: "forcedColor",
      group: "lighting",
      label: "强制颜色",
      description: "当灯光模式设置为'Forced'时，此颜色将覆盖活动效果",
      min: "0",
      max: "360",
      type: "color",
      default: "#009bde",
    },
  ];
}

//Plugin Version: Built for Protocol V1.0.6
const vKeys = [
   0,   1,  2,  3,  4,  5,  6,  7,  8,  9, 10, 11, 12, 13, 14, 15, 16, 17, 18, //19
   36, 35, 34, 33, 32, 31, 30, 29, 28, 27, 26, 25, 24, 23, 22, 21, 20, 19, //18
   37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, //18
   70, 69, 68, 67, 66, 65, 64, 63, 62, 61, 60, 59, 58, 57, 56, 55, //16
   71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87,  //17 
   99, 98, 97, 96, 95, 94, 93, 92, 91, 90, 89, 88,  //12
];

/*
  * ┌───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬───┬────┬───┬────┬────┐
  * │Esc│F1 │F2 │F3 │F4 │F5 │F6 │F7 │F8 │F9 │F10│F11│F12│Prt│Del│Home│End│PGUp│PGDn│
  * ├───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┼───┴───┼────┼───┼────┼────┤
  * │ ` │ 1 │ 2 │ 3 │ 4 │ 5 │ 6 │ 7 │ 8 │ 9 │ 0 │ - │ = │ Backsp│ Num│ / │  * │  - │
  * ├───┴─┬─┴─┬─┴─┬─┴─┬─┴─┬─┴─┬─┴─┬─┴─┬─┴─┬─┴─┬─┴─┬─┴─┬─┴─┬─────┼────┼───┼────┼────┤
  * │ Tab │ Q │ W │ E │ R │ T │ Y │ U │ I │ O │ P │ [ │ ] │  \  │  7 │ 8 │  9 │    │
  * ├─────┴┬──┴┬──┴┬──┴┬──┴┬──┴┬──┴┬──┴┬──┴┬──┴┬──┴┬──┴┬──┴─────┼────┼───┼────┤  + │
  * │ Caps │ A │ S │ D │ F │ G │ H │ J │ K │ L │ ; │ ' │  Enter │  4 │ 5 │  6 │    │
  * ├──────┴─┬─┴─┬─┴─┬─┴─┬─┴─┬─┴─┬─┴─┬─┴─┬─┴─┬─┴─┬─┴─┬─┴────┬───┼────┼───┼────┼────┤
  * │ Shift  │ Z │ X │ C │ V │ B │ N │ M │ , │ . │ / │Shift │ ↑ │  1 │ 2 │  3 │    │
  * ├────┬───┴┬──┴─┬─┴───┴───┴───┴───┴───┴──┬┴──┬┴──┬┴──┬───┼───┼────┼───┼────┤ Ent│
  * │Ctrl│Win │Alt │         Space          │Alt│Fn │Ctl│ ← │ ↓ │  → │ 0 │  . │    │
  * └────┴────┴────┴────────────────────────┴───┴───┴───┴───┴───┴────┴───┴────┴────┘
  */
const vKeyNames = [
  "Esc",    "F1",  "F2",   "F3",    "F4",   "F5", "F6",   "F7",     "F8",     "F9",     "F10",    "F11",    "F12",    "Prt",    "Del",    "Home",   "End",    "PGUp",   "PGDn",   //19
  "`",      "1",   "2",    "3",     "4",    "5",  "6",    "7",      "8",      "9",      "0",      "-",      "+",      "Backsp", "Num",    "Num /",  "Num *",  "Num -",  //18
  "Tab",    "Q",   "W",    "E",     "R",    "T",  "Y",    "U",      "I",      "O",      "P",      "[",      "]",      "\\",     "Num 7",  "Num 8",  "Num 9",  "Num +",  //18
  "Caps",   "A",   "S",    "D",     "F",    "G",  "H",    "J",      "K",      "L",      ";",      "'",      "Enter",  "Num 4",  "Num 5",  "Num 6",            //16
  "LShift", "Z",   "X",    "C",     "V",    "B",  "N",    "M",      ",",      ".",      "/",      "RShift", "Up",     "Num 1",  "Num 2",  "Num 3",  "Enter",  //17
  "LCtl",   "Win", "LAlt", "Space", "RAlt", "Fn", "RCtl", "Left",   "Down",   "Right",  "Num 0",  "Num .",                             //12
];


// 按键的物理位置 -- 电路原理图中按键的物理位置
const vKeyPositions = [
  [ 0, 0], [ 1, 0], [ 2, 0], [ 3, 0], [ 4, 0], [ 5, 0], [ 6, 0], [ 7, 0], [ 8, 0], [ 9, 0], [10, 0], [11, 0], [12, 0], [13, 0], [14, 0], [15, 0], [16, 0], [17, 0], [18, 0], //19
  [ 0, 1], [ 1, 1], [ 2, 1], [ 3, 1], [ 4, 1], [ 5, 1], [ 6, 1], [ 7, 1], [ 8, 1], [ 9, 1], [10, 1], [11, 1], [12, 1], [14, 1], [15, 1], [16, 1], [17, 1], [18, 1], //18
  [ 0, 2], [ 2, 2], [ 3, 2], [ 4, 2], [ 5, 2], [ 6, 2], [ 7, 2], [ 8, 2], [ 9, 2], [10, 2], [11, 2], [12, 2], [13, 2], [14, 2], [15, 2], [16, 2], [17, 2], [18, 3], //18
  [ 0, 3], [ 2, 3], [ 3, 3], [ 4, 3], [ 5, 3], [ 6, 3], [ 7, 3], [ 8, 3], [ 9, 3], [10, 3], [11, 3], [12, 3], [13, 3], [15, 3], [16, 3], [17, 3], //16
  [ 1, 4], [ 2, 4], [ 3, 4], [ 4, 4], [ 5, 4], [ 6, 4], [ 7, 4], [ 8, 4], [ 9, 4], [10, 4], [11, 4], [13, 4], [14, 4], [15, 4], [16, 4], [17, 4], [18, 5], //17
  [ 0, 5], [ 1, 5], [ 3, 5], [ 6, 5], [10, 5], [11, 5], [12, 5], [13, 5], [14, 5], [15, 5], [16, 5], [17, 5], //12
];


let LEDCount = 0;
let IsViaKeyboard = false;
const MainlineQMKFirmware = 1;
const VIAFirmware = 2;
const PluginProtocolVersion = "1.0.6";

export function LedNames() {
  return vKeyNames;
}

export function LedPositions() {
  return vKeyPositions;
}

export function vKeysArrayCount() {
  device.log('vKeys ' + vKeys.length);
  device.log('vKeyNames ' + vKeyNames.length);
  device.log('vKeyPositions ' + vKeyPositions.length);
}

export function Initialize() {
  requestFirmwareType();
  requestQMKVersion();
  requestSignalRGBProtocolVersion();
  requestUniqueIdentifier();
  requestTotalLeds();
  effectEnable();

}

export function Render() {
  sendColors();
}

export function Shutdown(SystemSuspending) {

  if(SystemSuspending) {
    sendColors("#000000"); // 系统睡眠或关机时关闭所有LED
  } else {
    if (shutdownMode === "SignalRGB") {
      sendColors(shutdownColor);
    } else {
      effectDisable();
    }
  }

  vKeysArrayCount(); // 用于调试数组计数

}

function commandHandler() {
  const readCounts = [];

  do {
    const returnpacket = device.read([0x00], 32, 10);
    processCommands(returnpacket);

    readCounts.push(device.getLastReadSize());

    // Extra Read to throw away empty packets from Via -- 中文：Via键盘总是发送第二个空数据包，需要读取并丢弃
    // Via always sends a second packet with the same Command Id.
    if(IsViaKeyboard) {
      device.read([0x00], 32, 10);
    }
  }
  while(device.getLastReadSize() > 0);

}

function processCommands(data) {
  switch(data[1]) {
  case 0x21:
    returnQMKVersion(data);
    break;
  case 0x22:
    returnSignalRGBProtocolVersion(data);
    break;
  case 0x23:
    returnUniqueIdentifier(data);
    break;
  case 0x24:
    sendColors();
    break;
  case 0x27:
    returnTotalLeds(data);
    break;
  case 0x28:
    returnFirmwareType(data);
    break;
  }
}

function requestQMKVersion() // 检查键盘运行的QMK固件版本号
{
  device.write([0x00, 0x21], 32);
  device.pause(30);
  commandHandler();
}

function returnQMKVersion(data) {
  const QMKVersionByte1 = data[2];
  const QMKVersionByte2 = data[3];
  const QMKVersionByte3 = data[4];
  device.log("QMK Version: " + QMKVersionByte1 + "." + QMKVersionByte2 + "." + QMKVersionByte3);
  device.log("QMK SRGB Plugin Version: "+ Version());
  device.pause(30);
}

function requestSignalRGBProtocolVersion() // 获取键盘运行的SignalRGB协议版本号
{
  device.write([0x00, 0x22], 32);
  device.pause(30);
  commandHandler();
}

function returnSignalRGBProtocolVersion(data) {
  const ProtocolVersionByte1 = data[2];
  const ProtocolVersionByte2 = data[3];
  const ProtocolVersionByte3 = data[4];

  const SignalRGBProtocolVersion = ProtocolVersionByte1 + "." + ProtocolVersionByte2 + "." + ProtocolVersionByte3;
  device.log(`SignalRGB协议版本号: ${SignalRGBProtocolVersion}`);


  if(PluginProtocolVersion !== SignalRGBProtocolVersion) {
    device.notify("不支持的协议版本号", `插件设计用于SignalRGB协议版本号 ${PluginProtocolVersion}. 此设备版本: ${SignalRGBProtocolVersion}`, 2, "Documentation");
  }

  device.pause(30);
}

function requestUniqueIdentifier() // 获取键盘唯一标识符，用于识别键盘型号
{
  if(device.write([0x00, 0x23], 32) === -1) {
    device.notify("不支持的固件版本", "此设备未运行SignalRGB兼容固件。点击文档按钮了解更多信息。", 3, "Documentation");
  }

  device.pause(30);
  commandHandler();
}


function returnUniqueIdentifier(data) {
  const UniqueIdentifierByte1 = data[2];
  const UniqueIdentifierByte2 = data[3];
  const UniqueIdentifierByte3 = data[4];

  if(!(UniqueIdentifierByte1 === 0 && UniqueIdentifierByte2 === 0 && UniqueIdentifierByte3 === 0)) {
    device.log("键盘唯一标识符: " + UniqueIdentifierByte1 + UniqueIdentifierByte2 + UniqueIdentifierByte3);
  }

  device.pause(30);
}

function requestTotalLeds() // 获取键盘总LED数量
{
  device.write([0x00, 0x27], 32);
  device.pause(30);
  commandHandler();
}

function returnTotalLeds(data) {
  LEDCount = data[2];
  device.log("键盘总LED数量: " + LEDCount);
  device.pause(30);
}

function requestFirmwareType() {
  device.write([0x00, 0x28], 32);
  device.pause(30);
  commandHandler();
}

function returnFirmwareType(data) {
  const FirmwareTypeByte = data[2];

  if(!(FirmwareTypeByte === MainlineQMKFirmware || FirmwareTypeByte === VIAFirmware)) {
    device.notify("不支持的固件版本", "点击文档按钮了解更多信息。", 3, "Documentation");
  }

  if(FirmwareTypeByte === MainlineQMKFirmware) {
    IsViaKeyboard = false;
    device.log("固件类型: Mainline");
  }

  if(FirmwareTypeByte === VIAFirmware) {
    IsViaKeyboard = true;
    device.log("固件类型: VIA");
  }

  device.pause(30);
}

function effectEnable() // 启用SignalRGB效果模式
{
  device.write([0x00, 0x25], 32);
  device.pause(30);
}

function effectDisable() //切换到硬件模式，关闭SignalRGB效果模式
{
  device.write([0x00, 0x26], 32);
  device.pause(30);
}

function createSolidColorArray(color) {
  const rgbdata = new Array(vKeys.length * 3).fill(0);

  for(let iIdx = 0; iIdx < vKeys.length; iIdx++) {
    const iLedIdx = vKeys[iIdx] * 3;
    rgbdata[iLedIdx] = color[0];
    rgbdata[iLedIdx+1] = color[1];
    rgbdata[iLedIdx+2] = color[2];
  }

  return rgbdata;
}

function grabColors(overrideColor) {
  if(overrideColor) {
    return createSolidColorArray(hexToRgb(overrideColor));
  } else if (LightingMode === "Forced") {
    return createSolidColorArray(hexToRgb(forcedColor));
  }

  const rgbdata = new Array(vKeys.length * 3).fill(0);

  for(let iIdx = 0; iIdx < vKeys.length; iIdx++) {
    const iPxX = vKeyPositions[iIdx][0];
    const iPxY = vKeyPositions[iIdx][1];
    const color = device.color(iPxX, iPxY);

    const iLedIdx = vKeys[iIdx] * 3;
    rgbdata[iLedIdx] = color[0];
    rgbdata[iLedIdx+1] = color[1];
    rgbdata[iLedIdx+2] = color[2];
  }

  return rgbdata;
}

function sendColors(overrideColor) {
  const rgbdata = grabColors(overrideColor);

  const LedsPerPacket = 9;
  let BytesSent = 0;
  let BytesLeft = rgbdata.length;

  while(BytesLeft > 0) {
    const BytesToSend = Math.min(LedsPerPacket * 3, BytesLeft);
    StreamLightingData(Math.floor(BytesSent / 3), rgbdata.splice(0, BytesToSend));

    BytesLeft -= BytesToSend;
    BytesSent += BytesToSend;
  }
}

function StreamLightingData(StartLedIdx, RGBData) {
  const packet = [0x00, 0x24, StartLedIdx, Math.floor(RGBData.length / 3)].concat(RGBData);
  device.write(packet, 33);
}

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  const colors = [];
  colors[0] = parseInt(result[1], 16);
  colors[1] = parseInt(result[2], 16);
  colors[2] = parseInt(result[3], 16);

  return colors;
}

export function Validate(endpoint) {
  return endpoint.interface === 1;
}

export function Image() {
  return "https://github.com/mynameiswutong/public-things/blob/9408534eaa0c226b49c65c4a095904f7fc37624e/y96/Y96.png";
}
