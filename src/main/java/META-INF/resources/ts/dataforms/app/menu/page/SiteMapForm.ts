/**
 * @fileOverview {@link SideMenuForm}クラスを記述したファイルです。
 */

import { MenuForm } from './MenuForm.js';
import { Menu } from '../../../menu/Menu.js';

/**
 * サイトマップフォームクラスです。
 * @extends MenuForm
 */
export class SiteMapForm extends MenuForm {
	/** 
	 * サイドメニュー情報。
	 */
	declare menuInfo: unknown;
	/**
	 * メニュー。
	 */
	private menu: Menu | null;

	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
		this.menu = null;
	}
	
	/**
	 * ページの各エレメントとの対応付け.
	 */
	public override attach(): void {
		super.attach();
		this.menu = this.newInstance(this.menuInfo) as Menu;
		this.menu.init();
		this.menu.attach();
	}
}
