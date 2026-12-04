/**
 * @fileOverview {@link OkCancelDialog} クラスを記述したファイルです。
 */

import { Dialog } from '../../controller/Dialog.js';
import { OkCancelForm } from './OkCancelForm.js';

type OkCancelDialogParameter = Record<string, unknown> & {
	formData: Record<string, unknown>;
};

/**
 * @class AlertDialog
 *
 * @extends Dialog
 */
export class OkCancelDialog extends Dialog {
	/**
	 * 結果通知メソッド。
	 */
	#resolv: ((value: Record<string, unknown> | null) => void) | null = null;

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
		logger.info('OkCancelDialog.attach()');
	}

	/**
	 * OkCancelFormのインスタンスを取得します。
	 * @return OkCancelFormのインスタンス。
	 */
	private getOkCancelForm(): OkCancelForm {
		const formId = Object.keys(this.formMap)[0];
		logger.log('form = ' + formId);
		const frm = this.getComponent(formId);
		return frm as OkCancelForm;
	}

	/**
	 * フォームの初期化処理を行います。
	 * @param p フォームデータ。
	 * <pre>
	 * p.formDataの内容をフォームに設定します。
	 * </pre>
	 */
	public setFormData(p: OkCancelDialogParameter): void {
		const frm = this.getOkCancelForm();
		logger.log('initForm data = ', p);
		frm.setFormData(p.formData);
	}

	/**
	 * モーダル表示処理。
	 * @param p パラメータ。
	 */
	public async doModal(p: OkCancelDialogParameter): Promise<Record<string, unknown> | null > {
		// フォームの処理結果を返すためのpromiseを作成。
		const ret = new Promise<Record<string, unknown> | null >((resolv) => {
			this.#resolv = resolv;
		});
		this.setFormData(p);
		this.showModal(p);
		return ret;
	}

	/**
	 * フォームの結果を取得します。
	 * @return フォームの処理結果。
	 */
	public getFormData(): Record<string, unknown> | null {
		const frm = this.getOkCancelForm();
		if (frm.ok) {
			return frm.getFormData();
		} else {
			return null;
		}
	}

	/**
	 * ダイアログクローズ前の処理。
	 * @param ev イベント情報。
	 * @param ui オブジェクト。
	 */
	protected override beforeClose(ev: JQuery.Event, ui: unknown): void {
		super.beforeClose(ev, ui);
		// フォームの処理結果を返します。
		const ret = this.getFormData();
		this.#resolv?.(ret);
	}
}
