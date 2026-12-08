/**
 * @fileOverview {@link TableGeneratorQueryResultForm}クラスを記述したファイルです。
 */

'use strict';

import { HtmlTable } from '../../../htmltable/HtmlTable.js';
import { PageScrollHtmlTable } from '../../../htmltable/PageScrollHtmlTable.js';
import { DataForms } from '../../../controller/DataForms.js';
import { QueryResultForm } from '../../../controller/QueryResultForm.js';

interface QueryResultRow {
	statusVal: string;
	differenceVal: string;
	rowNo?: number;
}

interface TableGeneratorResult {
	queryResult?: QueryResultRow[];
	[key: string]: unknown;
}

/**
 * @class TableGeneratorQueryResultForm
 *
 * @extends QueryResultForm
 */
export class TableGeneratorQueryResultForm extends QueryResultForm {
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
		this.get("printButton")!.on("click", () => {
			this.print();
		});
		const tbl = this.getComponent("queryResult") as PageScrollHtmlTable;
		// ソート結果の行番号を修正。
		tbl.getSortedList = () => {
			const list = HtmlTable.prototype.getSortedList.call(tbl) as QueryResultRow[];
			for (let i = 0; i < list.length; i++) {
				list[i]!.rowNo = i + 1;
			}
			return list;
		};
		// ソート時のイベントハンドラ設定。
		tbl.sortTable = (col: JQuery<HTMLElement>): void => {
			// SQLでのソートを行わずHtmlTableのソートロジックを使用する。
			logger.log("sort");
			HtmlTable.prototype.sortTable.call(tbl, col);
			if (this.queryResult != null) {
				this.queryResult.queryResult = tbl.getTableData();
				this.setQueryResultEventHandler();
			}
		};
	}

	/**
	 * 問い合わせ結果を表示します。
	 * @param result 問い合わせ結果。
	 */
	public override setFormData(result: TableGeneratorResult): void {
		super.setFormData(result);
		const queryResult = result.queryResult;
		if (queryResult != null) {
			for (let i = 0; i < queryResult.length; i++) {
				logger.log("statusVal=" + queryResult[i]!.statusVal + ",differenceVal=" + queryResult[0]!.differenceVal);
				if (queryResult[i]!.differenceVal == "1") {
					this.find("#queryResult tbody tr:eq(" + i + ")").addClass("warnTr");
				}
				if (queryResult[i]!.statusVal == "0") {
					this.find("#queryResult tbody tr:eq(" + i + ")").addClass("errorTr");
				}
			}
		}
	}

	/**
	 * テーブル定義書を印刷します。
	 */
	public print(): void {
		const dataforms = this.parent as DataForms;
		dataforms.resetErrorStatus();
		void this.submit("print");
	}
}
