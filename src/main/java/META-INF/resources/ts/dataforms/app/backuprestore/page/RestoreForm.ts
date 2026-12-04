/**
 * @fileOverview {@link RestoreForm}クラスを記述したファイルです。
 */

import { JsonResponse } from '../../../response/JsonResponse.js';
import { MessagesUtil } from '../../../util/MessagesUtil.js';
import { Form } from '../../../controller/Form.js';
import { DataForms } from '../../../controller/DataForms.js';

/**
 * @class RestoreForm
 *
 * @extends Form
 */
export class RestoreForm extends Form {
	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach(): void {
		super.attach();
		this.get('restoreButton')!.on("click", () => {
			void this.restore();
			return false;
		});
	}

	/**
	 * リストア処理を行います。
	 */
	private async restore(): Promise<void> {
		try {
			if (this.validate()) {
				const systemname = MessagesUtil.getMessage('message.systemname');
				const msg = MessagesUtil.getMessage('message.restoreconfirm');
				if (await currentPage.confirm(systemname, msg)) {
					const r = await this.submit('restore') as JsonResponse | null;
					if (r != null) {
						const dataforms = this.parent as DataForms;
						dataforms.resetErrorStatus();
						if (r.status == JsonResponse.INVALID) {
							currentPage.setErrorInfo(this.getValidationResult(r), this);
						} else {
							await currentPage.alert(systemname, r.result);
						}
					}
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}
}
