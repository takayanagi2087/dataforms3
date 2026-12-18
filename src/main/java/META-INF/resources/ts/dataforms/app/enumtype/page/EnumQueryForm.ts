/**
 * @fileOverview {@link EnumQueryForm}クラスを記述したファイルです。
 */

import { JsonResponse } from '../../../response/JsonResponse.js';
import { QueryForm } from '../../../controller/QueryForm.js';
import { Page } from '../../../controller/Page.js';
import { MessagesUtil } from '../../../util/MessagesUtil.js';


/**
 * @class EnumQueryForm
 *
 * @extends QueryForm
 */
export class EnumQueryForm extends QueryForm {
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
		if (currentPage.userInfo.userLevel == 'developer') {
			this.get('exportInitDataButton')!.on("click", () => {
				void this.exportInitData();
			});
			this.get('importDataButton')!.on("click", () => {
				void this.importInitData();
			});
		} else {
			this.get('exportInitDataButton')!.remove();
			this.get('importDataButton')!.remove();
		}
	}

	/**
	 * データのエクスポートを行います。
	 */
	private async exportInitData(): Promise<void> {
		try {
			const ret = await currentPage.confirm(null, MessagesUtil.getMessage('message.exportAsInitialDataConfirm'));
			if (ret) {
				const data = await this.submit('export') as JsonResponse | null;
				if (data != null) {
					await currentPage.alert(null, data.result);
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * データのインポートを行います。
	 */
	private async importInitData(): Promise<void> {
		try {
			const ret = await currentPage.confirm(null, MessagesUtil.getMessage('message.importInitialDataConfirm'));
			if (ret) {
				const data = await this.submit('importData') as JsonResponse | null;
				if (data != null) {
					await currentPage.alert(null, data.result);
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}
}
