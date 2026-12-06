/**
 * @fileOverview {@link QueryGeneratorQueryResultForm}クラスを記述したファイルです。
 */

'use strict';

import { MessagesUtil } from '../../../util/MessagesUtil.js';
import { JsonResponse } from '../../../response/JsonResponse.js';
import { HtmlTable } from '../../../htmltable/HtmlTable.js';
import { QueryResultForm } from '../../../controller/QueryResultForm.js';

/**
 * @class QueryGeneratorQueryResultForm
 *
 * @extends QueryResultForm
 */
export class QueryGeneratorQueryResultForm extends QueryResultForm {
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
	}

	/**
	 * SubQueryの生成を行います。
	 * @param btn ボタン。
	 */
	public async generateSubQuery(btn: JQuery<HTMLElement>): Promise<void> {
		try {
			const queryResult = this.getComponent("queryResult") as HtmlTable;
			const queryClassName = queryResult.getSameRowField(btn, "fullClassName").text();
			logger.log("queryClassName=" + queryClassName);
			const m = this.getWebMethod("generateSubQuery");
			const r = await m.execute("queryClass=" + queryClassName);
			if (r.status == JsonResponse.SUCCESS) {
				await currentPage.alert(null, r.result);
			}
			this.changePage();
		} catch (e) {
			currentPage.reportError(e);
		}
	}

	/**
	 * 問合せ結果にデフォルトイベント処理を設定します。
	 */
	public override setQueryResultEventHandler(): void {
		try {
			super.setQueryResultEventHandler();
			const queryResult = this.getComponent("queryResult") as HtmlTable;
			// リスト中のボタンに対してイベント処理を追加。
			this.find("[id$='\\.generateSubQueryButton']").on("click", async (ev) => {
				const current = $(ev.currentTarget);
				const sq = queryResult.getSameRowField(current, "subQuery").text();
				if (sq.length > 0) {
					const msg = MessagesUtil.getMessage("message.confirmsubquery");
					if (await currentPage.confirm(null, msg)) {
						await this.generateSubQuery(current);
					}
				} else {
					await this.generateSubQuery(current);
				}
			});
		} catch (e) {
			currentPage.reportError(e);
		}
	}
}
