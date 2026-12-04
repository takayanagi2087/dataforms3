/**
 * @fileOverview {@link MenuForm}クラスを記述したファイルです。
 */



import { Form } from '../../../controller/Form.js';

/**
 * メニューフォーム.
 * メニューを表示するフォームの基本クラスです。
　* @extends MenuForm
 */
export class MenuForm extends Form {
/*	declare menu: {
		menuGroupList: Record<string, unknown>[];
		update: () => void;
	};
*/
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * ページの各エレメントとの対応付け.
	 */
	public override attach(): void {
		super.attach();
	}

	/**
	 * メニュー項目を更新する.
	 */
	/*
	public async update(): Promise<void> {
		const thisForm = this;
		const method = this.getWebMethod('getMenu');
		const ret = await method.execute('');
		if (ret.status == JsonResponse.SUCCESS) {
			thisForm.menu.menuGroupList = ret.result.menuGroupList;
			logger.log("thisForm.menu = ", thisForm.menu);
			thisForm.menu.update();
		}
	}*/
}
