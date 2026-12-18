/**
 * @fileOverview ImportDataFormクラスを記述したファイルです。
 */

'use strict';

import { Form } from '../../../controller/Form.js';
import { Dialog } from '../../../controller/Dialog.js';
import { TableManagementQueryResultForm } from './TableManagementQueryResultForm.js';

/**
 * @class ImportDataForm
 * テーブル情報フォームクラス。
 * <pre>
 * テーブル情報を表示するためのフォームです。
 * </pre>
 * @extends Form
 */
export class ImportDataForm extends Form {
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * HTMLエレメントフォームとの対応付けを行います。
	 *
	 */
	public override attach(): void {
		super.attach();
		this.get('importButton')!.on("click", (): void => {
			const rform = currentPage.getComponent('queryResultForm') as TableManagementQueryResultForm;
			const path = this.getFieldValue('pathName') as string;
			rform.importTableData(path);
			const dialog = this.parent as Dialog;
			dialog.close();
		});
	}
}
