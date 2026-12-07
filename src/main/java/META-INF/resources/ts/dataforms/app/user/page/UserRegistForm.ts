/**
 * @fileOverview UserRegistFormクラスを記述したファイルです。
 */

import { EditForm } from '../../../controller/EditForm.js';

/**
 * ユーザ登録フォーム設定情報。
 */
type UserRegistPageConfig = {
	/**
	 * メールアドレスをログインIDとする。
	 */
	loginIdIsMail: boolean,
	/**
	 * メールアドレスのチェックを行う。
	 */
	mailCheck: boolean,
	/**
	 * ユーザ有効化ページのURLをメールする。
	 */
	sendUserEnableMail: boolean
};

/**
 * @class UserRegistForm
 *
 * 外部ユーザ登録フォーム。
 * @extends EditForm
 */
export class UserRegistForm extends EditForm {
	/** 
	 * 設定情報 
	 * */
	declare config: UserRegistPageConfig;
	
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
		logger.log('config=' + JSON.stringify(this.config));
		if (this.config.loginIdIsMail) {
			this.get('loginId')!.parents('tr:first').hide();
			this.get('mailAddress')!.on("change", (ev: JQuery.ChangeEvent) => {
				this.copyToLoginId($(ev.currentTarget));
			});
		}
		if (!this.config.mailCheck) {
			this.get('mailAddressCheck')!.parents('tr:first').hide();
		}
	}

	/**
	 * メールアドレスをloginIdへコピーします。
	 */
	public copyToLoginId(txt: JQuery): void {
		this.setFieldValue('loginId', txt.val());
	}
}
