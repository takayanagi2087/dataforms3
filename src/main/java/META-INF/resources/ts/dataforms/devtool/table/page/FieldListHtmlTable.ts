/**
 * @fileOverview {@link FieldListHtmlTable}クラスを記述したファイルです。
 */

'use strict';

import { EditableHtmlTable } from '../../../htmltable/EditableHtmlTable.js';
import { Form } from '../../../controller/Form.js';

/**
 * @class FieldListHtmlTable
 *
 * @extends EditableHtmlTable
 */
export class FieldListHtmlTable extends EditableHtmlTable {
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
	 * 行追加時に呼び出されるメソッドです。
	 *
	 * @param rowid 設定する行のID('tableid[idx]'形式)。
	 */
	public override onAddTr(rowid: string): void {
		super.onAddTr(rowid);
		logger.log("rowid=" + rowid);
		const form = this.parent as Form;
		const tpkgname = form.get("packageName")!.val() as string;
		const pkg = this.get(rowid + ".packageName");
		const spkg = this.get(rowid + ".superPackageName");
		if ((pkg!.val() as string).length == 0) {
			if (/^.+\.dao\.table$/.test(tpkgname)) {
				pkg!.val(tpkgname.replace(/dao.table$/, "field"));
			} else {
				pkg!.val(tpkgname.replace(/dao$/, "field"));
			}
		}
		if ((spkg!.val() as string).length == 0) {
			spkg!.val("jp.dataforms.fw");
		}
	}
}
