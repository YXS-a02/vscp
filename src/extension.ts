// 模块 'vscode' 包含了 VS Code 的可扩展性 API
// 导入该模块，并在下面的代码中使用别名 vscode 来引用它
import * as vscode from 'vscode';

// 当你的扩展被激活时，会调用此方法
// 扩展会在第一次执行命令时被激活
export function activate(context: vscode.ExtensionContext) {

	// 使用控制台输出诊断信息（console.log）和错误信息（console.error）
	// 这行代码只会在你的扩展被激活时执行一次
	console.log('Congratulations, your extension "vscp" is now active!');

	// 命令已在 package.json 文件中定义
	// 现在使用 registerCommand 提供命令的实现
	// commandId 参数必须与 package.json 中的 command 字段匹配
	const helloDisposable = vscode.commands.registerCommand('vscp.helloWorld', () => {
		// 你在这里编写的代码将在每次执行命令时运行
		// 向用户显示一个消息框
		vscode.window.showInformationMessage('Hello World from YVSCP!');
		vscode.window.showInputBox({ prompt: '请输入内容' }).then((value: string | undefined) => {
			if (value) {
				vscode.window.showInformationMessage(`你输入了: ${value}`);
			} else {
				vscode.window.showInformationMessage('你没有输入任何内容');
			}
		});
	});

	const aboutDisposable = vscode.commands.registerCommand('vscp.about', () => {
		vscode.window.showInformationMessage('a');
	});

	context.subscriptions.push(helloDisposable, aboutDisposable);
}

// 当你的扩展被停用时，会调用此方法
export function deactivate() {}

