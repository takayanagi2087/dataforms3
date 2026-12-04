/**
 * @fileOverview {@link AlertDialog}クラスを記述したファイルです。
 */

import { Dialog } from './Dialog.js';

/**
 * @class AlertDialog
 *
 * @extends Dialog
 */
export class AlertDialog extends Dialog {
	/**
	 * メッセージ。
	 */
	#message: string | null;
	public set message(msg: string) {
		this.#message = msg;
	}
	/** 
	 * OKボタン押下時の処理。
	 */
	#okFunc: (() => void) | null;
	public set okFunc(okFunc: (() => void)) {
		this.#okFunc = okFunc;
	}
	
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
		this.#message = null;
		this.#okFunc = null;
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach(): void {
		super.attach();
		this.get('alertOkButton')!.on("click", () => {
			this.close();
			if (this.#okFunc != null) {
				this.#okFunc.call(this);
			}
			return false;
		});
	}

	/**
	 * ダイアログを表示します。
	 * @param modal モーダル表示の場合true。
	 * @param p 追加プロパティ。
	 */
	public override show(modal: boolean, p?: Record<string, unknown>): void {
		if (this.#message != null) {
			this.get('alertMessage')!.html(this.#message);
			super.show(modal, p);
		} else {
			logger.error("this.message is null.");
		}
	}
}
