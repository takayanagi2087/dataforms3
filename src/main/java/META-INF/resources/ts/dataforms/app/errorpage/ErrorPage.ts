/**
 * @fileOverview {@link ErrorPage}クラスを記述したファイルです。
 */

import { MessagesUtil } from '../../util/MessagesUtil.js';
import { BasePage } from '../base/page/BasePage.js';

/**
 * @class ErrorPage
 *
 * エラーメッセージページクラスです。
 * <pre>
 * エラーメッセージ表示ページです。
 * </pre>
 * @extends BasePage
 */
export class ErrorPage extends BasePage {
	/**
	 * エラーメッセージ。
	 */
	declare errorMessage: string;
	
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach(): void {
		super.attach();
		const title = MessagesUtil.getMessage('errorpage.title');
		const backButton = MessagesUtil.getMessage('errorpage.backbutton');
		const message = this.errorMessage;
		$('title').html(title);
		$('h1').html(title);
		this.get('errorMessages')!.html(message);
		this.get('backButton')!.val(backButton);
	}
}
