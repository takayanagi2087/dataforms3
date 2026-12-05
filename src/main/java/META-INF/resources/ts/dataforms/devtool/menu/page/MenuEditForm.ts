/**
 * @fileOverview MenuEditFormクラスを記述したファイルです。
 */

'use strict';

import { EditForm } from "../../../controller/EditForm.js";
import { MenuTable } from "./MenuTable.js";


/**
 * @class MenuEditForm
 *
 * @extends EditForm
 */
export class MenuEditForm extends EditForm {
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
	 * 編集モードにします。
	 * <pre>
	 * 各フィールドを編集可能状態にします。
	 * </pre>
	 */
	public override toEditMode(): void {
		super.toEditMode();
		const table = this.getComponent("menuList") as MenuTable;
		table.lockDataformsMenu();
	}
}