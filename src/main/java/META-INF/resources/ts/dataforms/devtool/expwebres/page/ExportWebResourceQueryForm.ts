/**
 * @fileOverview {@link ExportWebResourceQueryForm}クラスを記述したファイルです。
 */

'use strict';

// import { MessagesUtil } from '../../../util/MessagesUtil.js';
// import { ValidationError } from '../../../validator/ValidationError.js';
import { JsonResponse } from '../../../response/JsonResponse.js';
import { QueryForm } from '../../../controller/QueryForm.js';
import { DataForms } from '../../../controller/DataForms.js';

/**
 * @class ExportWebResourceQueryForm
 *
 * @extends QueryForm
 */
export class ExportWebResourceQueryForm extends QueryForm {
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
		this.get("exportTslibButton")!.on("click", () => {
			logger.log("exportTslibButton");
			this.onExportTsLib();
			return false;
		});
	}
	
	/**
	 * TypeScriptライブラリをプロジェクトにエクスポートします。
	 */
	async onExportTsLib(): Promise<void> {
		try {
			if (this.validate()) {
				const df = this.parent as DataForms;
				const r = await this.submit("exportTsLib") as JsonResponse;
				df.resetErrorStatus();
				if (r.status == JsonResponse.SUCCESS) {
					logger.dir(r);
				} else {
					df.setErrorInfo(this.getValidationResult(r), this);
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}
	
	// 独自のWebメソッドを呼び出す場合は、以下のコードを参考にしてください。
	/**
	 * Webメソッドの呼び出しサンプル。
	 *
	 */
/*
	private async callWebMethod(): Promise<void> {
		try {
			if (this.validate()) {
				let r = await this.submit("webMethod");
				this.parent.resetErrorStatus();
				if (r.status == JsonResponse.SUCCESS) {
					// TODO:成功時の処理を記述します。
					// 応答情報をログ表示
					logger.dir(r);
				} else {
					this.parent.setErrorInfo(this.getValidationResult(r), this);
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}
*/


	// フォーム単位のバリデーションを行う場合は以下のコメントを参考に実装してください。
	/**
	 * フォームのバリデーション。
	 * <pre>
	 * フォーム内のフィールド関連チェックを実装します。
	 * </pre>
	 */
/*
	public override validateForm(): void {
		let list = super.validateForm();
		if (list.length == 0) {
			if (エラー判定) {
				list.push(new ValidationError("fieldId", MessagesUtil.getMessage("error.messagekey")));
			}
		}
		return list;
	}
*/

	// フォームの計算処理を行う場合、以下の処理を参考にしてください。
	/**
	 * 計算イベント処理を行います。
	 * <pre>
	 * 計算イベントフィールドが更新された場合、このメソッドが呼び出されます。
	 * データ入力時の自動計算が必要な場合このメソッドをオーバーライドしてください。
	 * </pre>
	 * @param {jQuery} element イベントが発生した要素。初期表示の時等特定フィールドが要因でない場合はnullが設定されます。
	 *
	 */
/*
	public override onCalc(element): void {
	}
*/


	// フォームの各種動作をカスタマイズするには以下のメソッドをオーバーライドしてください。

	/**
	 * 各フィールドにデータを設定します。
	 * <pre>
	 * 新規モードの場合、削除ボタンを隠します。
	 * </pre>
	 * @param {Object} data フォームデータ.
	 *
	 */
/*
	public override setFormData(data): void {
		super.setFormData(data);
	}
*/

	/**
	 * 問合せを行います。
	 */
/*
	public override async query(): Promise<void> {
		// TODO:問合せの前処理を実装してください。
		await super.query();
	}
*/

	/**
	 * リセットを行います。
	 */
/*
	public override reset():void {
		// TODO:リセットの前処理を実装してください。
		super.reset();
	}
*/


	/**
	 * エクスポートを行います。
	 */
/*
	public override async exportData(): Promise<void> {
		// TODO:エクスポートの前処理を実装してください。
		await super.exportData();
	}
*/

}

