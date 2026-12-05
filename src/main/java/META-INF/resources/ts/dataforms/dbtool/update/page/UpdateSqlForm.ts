/**
 * @fileOverview UpdateSqlFormクラスを記述したファイルです。
 */

'use strict';

import { JsonResponse } from '../../../response/JsonResponse.js';
import { StringUtil } from '../../../util/StringUtil.js';
import { MessagesUtil } from '../../../util/MessagesUtil.js';
import { Form } from '../../../controller/Form.js';
import { DataForms } from '../../../controller/DataForms.js';

declare const currentPage: any;
declare const logger: any;

/**
 * @class UpdateSqlForm
 *
 * @extends Form
 */
export class UpdateSqlForm extends Form {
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
		this.get('generateSqlButton')!.on('click', (): boolean => {
			void this.generateSql();
			return false;
		});
		this.get('updateButton')!.on('click', (): boolean => {
			void this.update();
			return false;
		});
	}

	/**
	 * SQL作成用バリデーション。
	 * @return バリデーション結果。
	 */
	private validateForGenerateSql(): boolean {
		const pname = this.get('packageName')!.val() as string;
		const clsname = this.get('tableClassName')!.val() as string;
		if (StringUtil.isBlank(pname) || StringUtil.isBlank(clsname)) {
			return false;
		} else {
			return true;
		}
	}

	/**
	 * SQLの作成処理。
	 */
	public async generateSql(): Promise<void> {
		try {
			const sql = this.get('sql')!.val() as string;
			if (sql.length > 0) {
				const yes = await currentPage.confirm(null, MessagesUtil.getMessage('confirm.updatesql'));
				if (!yes) {
					return;
				}
			}
			if (this.validateForGenerateSql()) {
				const r = await this.submit('generateSql') as JsonResponse;
				const dataforms = this.parent as DataForms;
				dataforms.resetErrorStatus();
				if (r.status == JsonResponse.SUCCESS) {
					logger.dir(r);
					this.get('sql')!.val(r.result);
				} else {
					dataforms.setErrorInfo(this.getValidationResult(r), this);
				}
			} else {
				const msg = MessagesUtil.getMessage('error.requiredtableclass');
				await currentPage.alert(null, msg);
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * 更新処理。
	 */
	public async update(): Promise<void> {
		try {
			if (this.validate()) {
				const r = await this.submit('update') as JsonResponse;
				const dataforms = this.parent as DataForms;
				dataforms.resetErrorStatus();
				if (r.status == JsonResponse.SUCCESS) {
					logger.dir(r);
					await currentPage.alert(null, r.result);
				} else if (r.status == JsonResponse.INVALID) {
					dataforms.setErrorInfo(this.getValidationResult(r), this);
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * 各フィールドにデータを設定します。
	 * <pre>
	 * 新規モードの場合、削除ボタンを隠します。
	 * </pre>
	 * @param data フォームデータ.
	 *
	 */
	/*
	setFormData(data) {
		super.setFormData(data);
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
	validateForm() {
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
	 * @param element イベントが発生した要素。初期表示の時等特定フィールドが要因でない場合はnullが設定されます。
	 *
	 */
	/*
	onCalc(element) {
	}
	*/
}