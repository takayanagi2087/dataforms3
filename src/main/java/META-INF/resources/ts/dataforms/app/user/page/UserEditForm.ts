/**
 * @fileOverview UserEditFormクラスを記述したファイルです。
 */

import { EditForm } from '../../../controller/EditForm.js';

/**
 * @class UserEditForm
 *
 * @extends EditForm
 */
export class UserEditForm extends EditForm {
	/**
	 * パスワードタイプ。
	 */
	declare userPasswordType: string;

	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public attach(): void {
		super.attach();
	}

	public toEditMode(): void {
		super.toEditMode();
		if (this.saveMode == 'new') {
			this.find('.passwordTr').show();
		} else {
			if (this.userPasswordType == 'IRREVERSIBLE_PASSWORD') {
				this.find('.passwordTr').hide();
			} else {
				this.find('.passwordTr').show();
			}
		}
	}

	/**
	 * データの設定。
	 * @param data 表示データ。
	 */
	public setFormData(data: Record<string, unknown>): void {
		logger.log('data=', data);
		super.setFormData(data);
	}
}
