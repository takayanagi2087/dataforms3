/**
 * @fileOverview {@link ConfirmDialog}クラスを記述したファイルです。
 */

import { Dialog } from './Dialog.js';

/**
 * @class ConfirmDialog
 *
 * @extends Dialog
 */
export class ConfirmDialog extends Dialog {
	/** 
	 * メッセージプロパティ。 
	 */
	#message: string | null;
	public set message(v: string) {
		this.#message = v;
	}
	
	/** 
	 * OK関数。
	 */
	#okFunc: (() => void) | null;
	public set okFunc(v: (() => void) | null) {
		this.#okFunc = v;
	}
	
	/**
	 * Cancel関数。
	 */
	#cancelFunc: (() => void) | null;
	public set cancelFunc(v: (() => void) | null) {
		this.#cancelFunc = v;
	}

	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
		this.#message = null;
		this.#okFunc = null;
		this.#cancelFunc = null;
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach(): void {
		super.attach();
		this.get('confirmOkButton')!.on("click", () => {
			this.close();
			if (this.#okFunc != null) {
				this.#okFunc.call(this);
			}
			return false;
		});
		this.get('confirmCancelButton')!.on("click", () => {
			this.close();
			if (this.#cancelFunc != null) {
				this.#cancelFunc.call(this);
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
			this.get('confirmMessage')!.html(this.#message);
			super.show(modal, p);
		} else {
			logger.error("this.message is null.");
		}
	}
}