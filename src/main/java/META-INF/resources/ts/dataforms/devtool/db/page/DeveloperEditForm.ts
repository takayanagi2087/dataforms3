/**
 * @fileOverview DeveloperEditFormクラスを記述したファイルです。
 */

'use strict';

import { EditForm } from '../../../controller/EditForm.js';


/**
 * @class DeveloperEditForm
 *
 * @extends EditForm
 */
export class DeveloperEditForm extends EditForm {
	/** 
	 * ユーザー情報の初期化データがあるかどうか ?
	 */
	declare userInfoDataExists: boolean;

	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach(): void {
		super.attach();
		if (this.userInfoDataExists) {
			this.get('flagDiv')!.show();
		} else {
			this.get('flagDiv')!.hide();
		}
		this.get('userImportFlag')!.on('click', (ev: JQuery.ClickEvent): void => {
			if ($(ev.currentTarget).prop('checked')) {
				this.find('.userInfo').hide();
			} else {
				this.find('.userInfo').show();
			}
		});
	}

	/**
	 * フォームデータを設定します。
	 */
	public override setFormData(data: Record<string, unknown>): void {
		super.setFormData(data);
		if (this.userInfoDataExists) {
			if (data.userImportFlag === '1') {
				this.find('.userInfo').hide();
			} else {
				this.find('.userInfo').show();
			}
		}
	}

	/**
	 * フォームのチェックを行います。
	 * @return バリデーション結果。
	 */
	public override validate(): boolean {
		if (this.get('userImportFlag')!.prop('checked')) {
			return true;
		} else {
			return super.validate();
		}
	}
}
