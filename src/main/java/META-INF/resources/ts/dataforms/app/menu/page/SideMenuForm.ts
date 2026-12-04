/**
 * @fileOverview {@link SideMenuForm}クラスを記述したファイルです。
 */


import { MenuForm } from './MenuForm.js';
import { Menu } from '../../../menu/Menu.js';

/**
 * 左側の再度メニューを表示するフォームクラスです.
　* @extends MenuForm
 */
export class SideMenuForm extends MenuForm {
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
