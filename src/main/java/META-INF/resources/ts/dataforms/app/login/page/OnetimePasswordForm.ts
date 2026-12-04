/**
 * @fileOverview OnetimePasswordFormクラスを記述したファイルです。
 */

import { JsonResponse } from '../../../response/JsonResponse.js';
import { DataForms } from '../../../controller/DataForms.js';
import { Form } from '../../../controller/Form.js';

declare const currentPage: any;

/**
 * @class OnetimePasswordForm
 *
 * @extends Form
 */
export class OnetimePasswordForm extends Form {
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
		this.get('loginButton')!.on("click", () => {
			void this.login();
			return false;
		});
		this.get('sendButton')!.on("click", () => {
			void this.send();
			return false;
		});
	}

	/**
	 * ログインを行います。
	 */
	private async login(): Promise<void> {
		try {
			if (this.validate()) {
				const r = await this.submit('login') as JsonResponse || null;
				if (r != null) {
					const dataforms = this.parent as DataForms;
					dataforms.resetErrorStatus();
					if (r.status == JsonResponse.SUCCESS) {
						currentPage.toTopPage();
					} else {
						dataforms.setErrorInfo(this.getValidationResult(r), this);
					}
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * パスワード再送信。
	 */
	private async send(): Promise<void> {
		try {
			const r = await this.submit('sendOnetimePassword') as JsonResponse | null;
			if (r != null) {
				if (r.status == JsonResponse.SUCCESS) {
					currentPage.alert(null, r.result);
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}
}
