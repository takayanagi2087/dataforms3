/**
 * @fileOverview UserQueryFormクラスを記述したファイルです。
 */

import { MessagesUtil } from '../../../util/MessagesUtil.js';
import { QueryForm } from '../../../controller/QueryForm.js';
import { JsonResponse } from '../../../response/JsonResponse.js';

/**
 * @class UserQueryForm
 *
 * @extends QueryForm
 */
export class UserQueryForm extends QueryForm {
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
				const data = await this.submit('export') as JsonResponse;
				await currentPage.alert(null, data.result);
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
				const data = await this.submit('importData') as JsonResponse;
				await currentPage.alert(null, data.result);
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}
}