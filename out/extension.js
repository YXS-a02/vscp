"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
// 模块 'vscode' 包含了 VS Code 的可扩展性 API
// 导入该模块，并在下面的代码中使用别名 vscode 来引用它
const vscode = __importStar(require("vscode"));
// 当你的扩展被激活时，会调用此方法
// 扩展会在第一次执行命令时被激活
function activate(context) {
    // 使用控制台输出诊断信息（console.log）和错误信息（console.error）
    // 这行代码只会在你的扩展被激活时执行一次
    console.log('Congratulations, your extension "vscp" is now active!');
    // 命令已在 package.json 文件中定义
    // 现在使用 registerCommand 提供命令的实现
    // commandId 参数必须与 package.json 中的 command 字段匹配
    const disposable = vscode.commands.registerCommand('vscp.helloWorld', () => {
        // 你在这里编写的代码将在每次执行命令时运行
        // 向用户显示一个消息框
        vscode.window.showInformationMessage('Hello World from YVSCP!');
        vscode.window.showInputBox({ prompt: '请输入内容' }).then(value => {
            if (value) {
                vscode.window.showInformationMessage(`你输入了: ${value}`);
            }
            else {
                vscode.window.showInformationMessage('你没有输入任何内容');
            }
        });
    });
    const a = vscode.commands.registerCommand('vscp.about', () => {
        vscode.window.showInformationMessage('a');
    });
    context.subscriptions.push(disposable);
}
// 当你的扩展被停用时，会调用此方法
function deactivate() { }
//# sourceMappingURL=extension.js.map