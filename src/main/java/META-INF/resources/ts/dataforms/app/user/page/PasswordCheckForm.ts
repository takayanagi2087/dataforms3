/**
 * @fileOverview PasswordCheckFormクラスを記述したファイルです。
 */

import { DataForms } from '../../../controller/DataForms.js';
import { Form } from '../../../controller/Form.js';
import { JsonResponse } from '../../../response/JsonResponse.js';

/**
 * @class PasswordCheckForm
 *
 * @extends Form
 */
export class PasswordCheckForm extends Form {
	declare onOkScript: string;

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
		this.get('checkPasswordButton')!.on("click", () => {
			void this.checkPassword();
			return false;
		});
	}

	/**
	 * パスワードの確認。
	 */
	private async checkPassword(): Promise<void> {
		try {
			if (this.validate()) {
				const r = await this.submit('checkPassword') as JsonResponse;
				const dataforms = this.parent as DataForms;
				dataforms.resetErrorStatus();
				logger.log('r=', r);
				if (r.status == JsonResponse.SUCCESS) {
					eval(this.onOkScript);
				} else {
					dataforms.setErrorInfo(this.getValidationResult(r), this);
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}
}
