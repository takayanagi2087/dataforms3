/**
 * @fileOverview {@link PageScrollHtmlTable}クラスを記述したファイルです。
 */

'use strict';

// import { Form } from '../controller/Form.js';
import { QueryResultForm } from '../controller/QueryResultForm.js';
import { Field } from '../field/base/Field.js';
import { HtmlTable } from './HtmlTable.js';


/*type QueryResultForm = Form & {
	changePage():void;
};*/

/*
type SortableField = {
	id: string;
	currentSortOrder: string;
	sortOrder: string;
};*/

/**
 * @class PageScrollHtmlTable
 * ページスクロールHTMLテーブルクラス。
 * <pre>
 * 行の追加、削除、ドラックによる順序変更をサポートします。
 * </pre>
 * @extends HtmlTable
 */
export class PageScrollHtmlTable extends HtmlTable {
	declare additionalHtmlText: string;
	public sortOrder: string;

	
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
		this.sortOrder = '';
	}

	/**
	 * エレメントとの対応付け.
	 */
	public override attach(): void {
		this.sortOrder = '';
		super.attach();

		this.get()!.before(this.additionalHtmlText);

		this.parent!.find('div.pageController :input').each((_, el) => {
			const id = $(el).attr(this.getIdAttribute());
			if ($(el).attr('name') == null && id != null) {
				$(el).attr('name', id);
			}
		});

		// TODO: ページャーの構造は見直した方がよいかも。
		// ページャー関連のユニークIDを設定します。
		this.setPageControllerRealId('hitCount');
		this.setPageControllerRealId('pageNo');
		this.setPageControllerRealId('linesPerPage');

		this.sortOrder = this.getSortOrder();
	}

	/**
	 * ページャー関連のコンポートネントにユニークなIDを設定します。
	 * @param fid フィールドID。
	 */
	private setPageControllerRealId(fid: string): void {
		const comp = this.parent!.getComponent(fid);
		const jq = this.parent!.find(
			'[' + this.getIdAttribute() + "='" + fid + "']"
		);

		jq.attr('id', comp!.realId);
	}

	/**
	 * ソート順の情報を取得します。
	 * @return ソート順情報。
	 */
	private getSortOrder(): string {
		const flist = this.getSortFieldList() as Field[];
		let sortOrder = '';

		for (let i = 0; i < flist.length; i++) {
			if (sortOrder.length > 0) {
				sortOrder += ',';
			}

			const f = flist[i];
			sortOrder += f.id + ':' + f.currentSortOrder;
		}

		return sortOrder;
	}

	/**
	 * ソートを行います。
	 * @param col ソートするカラム。.
	 *
	 */
	public override sortTable(col: JQuery<HTMLElement>): void {
		this.changeSortMark(col);
		this.sortOrder = this.getSortOrder();

		for (let i = 0; i < this.fields.length; i++) {
			const f = this.fields[i];
			f.sortOrder = f.currentSortOrder;
		}

		if (this.parent != null) {
			const qrf = this.parent as QueryResultForm;
			qrf.get('pageNo')!.val('0');
			qrf.changePage();
		}
	}
}
