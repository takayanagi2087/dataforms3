/**
 * @fileOverview QueryExecutorQueryFormクラスを記述したファイルです。
 */

'use strict';

import { JsonResponse } from '../../../response/JsonResponse.js';
import { QueryForm } from '../../../controller/QueryForm.js';

declare const currentPage: any;

/**
 * @class QueryExecutorQueryForm
 *
 * @extends QueryForm
 */
export class QueryExecutorQueryForm extends QueryForm {
	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach(): void {
		super.attach();
	}

	/**
	 * Queryクラスに対応するSQLを取得します。
	 */
	public async getSql(): Promise<void> {
		try {
			const r = await this.submit('getSql') as JsonResponse;
			if (r.status === JsonResponse.SUCCESS) {
				this.get('sql')!.val(r.result);
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}
}
