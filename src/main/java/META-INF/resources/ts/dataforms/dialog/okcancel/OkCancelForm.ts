/**
 * @fileOverview {@link OkCancelFrom}クラスを記述したファイルです。
 */

import { Dialog } from '../../controller/Dialog.js';
import { Form } from '../../controller/Form.js';

/**
 * @class OkCancelForm
 *
 * データ編集フォーム。
 * <pre>
 * データ編集を行うフォームです。
 * </pre>
 * @extends Form
 *
 * @prop ok OKボタンが押下された場合true。
 */
export class OkCancelForm extends Form {
	/**
	 * okプロパティ。
	 */
	#ok = false;

	public get ok(): boolean {
		return this.#ok;
	}

	public set ok(ok: boolean) {
		this.#ok = ok;
	}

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
		console.log('OkCancelForm.attach()');
		this.get('okButton')!.on("click", () => {
			logger.log('okButton');
			this.#onOkButton();
			return false;
		});
		this.get('cancelButton')!.on("click", () => {
			logger.log('cancelButton');
			this.#onCancelButton();
			return false;
		});
	}

	/**
	 * OKボタン押下時の処理。
	 */
	protected onOkButton(): void {}

	#onOkButton(): void {
		if (this.validate()) {
			this.#ok = true;
			this.onOkButton();
			const dialog = this.parent as Dialog;
			dialog!.close();
		}
	}

	/**
	 * Cancelボタン押下時の処理。
	 */
	protected onCancelButton(): void {}

	#onCancelButton(): void {
		this.#ok = false;
		this.onCancelButton();
		const dialog = this.parent as Dialog;
		dialog!.close();
	}
}
