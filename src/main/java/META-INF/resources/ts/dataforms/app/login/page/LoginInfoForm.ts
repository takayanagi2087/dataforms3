/**
 * @fileOverview LoginInfoFormクラスを記述したファイルです。
 */

import { Form } from '../../../controller/Form.js';
import { JsonResponse } from '../../../response/JsonResponse.js';

declare const currentPage: any;

/**
 * @class LoginInfoForm
 *
 * ユーザ情報フォーム。
 * <pre>
 * ログインしているユーザの情報を表示するフォームです。
 * </pre>
 * @extends Form
 */
export class LoginInfoForm extends Form {
	/**
	 * ユーザ登録ページのURL。
	 * 外部からのユーザー登録が有効な場合設定される。
	 */
	declare userRegistPage: string | null | undefined;

	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * ログイン状態の更新.
	 */
	async update(): Promise<void> {
		const thisForm = this;
		const method = this.getWebMethod('getUserInfo');
		const ret = await method.execute('');
		if (ret.status == JsonResponse.SUCCESS) {
			if (ret.result.loginId != null) {
				thisForm.setFormData(ret.result);
				thisForm.get('underLoginDiv')!.show();
				thisForm.get('dontLoginDiv')!.hide();
				if (window.opener != null) {
					this.get('logoutButton')!.hide();
				} else {
					this.get('logoutButton')!.show();
				}
			} else {
				thisForm.get('underLoginDiv')!.hide();
				thisForm.get('dontLoginDiv')!.show();
			}
			if (window.opener != null) {
				this.get('pageCloseButton')!.show();
			} else {
				this.get('pageCloseButton')!.hide();
			}
		}
	}

	/**
	 * ログアウト処理.
	 */
	async logout(): Promise<void> {
		try {
			const method = this.getWebMethod('logout');
			await method.execute('');
			currentPage.toTopPage();
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * ページの各エレメントとの対応付け.
	 */
	public override attach(): void {
		super.attach();
		if (this.userRegistPage != null) {
			this.get('regUserButton')!.on("click", () => {
				window.location.href =
					currentPage.contextPath + this.userRegistPage + '.' + currentPage.pageExt;
			});
		} else {
			this.get('regUserButton')!.remove();
		}
		this.get('logoutButton')!.on("click", () => {
			void this.logout();
		});
		this.get('pageCloseButton')!.on("click", () => {
			window.close();
		});
		void this.update();
	}
}
