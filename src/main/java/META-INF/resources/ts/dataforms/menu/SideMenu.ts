/**
 * @fileOverview {@link SideMenu}クラスを記述したファイルです。
 */

'use strict';

import { Menu } from '../menu/Menu.js';

/**
 * @class SideMenu
 *
 * サイドメニュークラス。
 * <pre>
 * </pre>
 * @extends Menu
 */
export class SideMenu extends Menu {
	/**
	 * メニュー表示設定。
	 */
	declare multiOpenMenu: boolean;
	
	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach(): void {
		super.attach();
		const menu = this.get();
		if (menu != null) {
			menu.find('.sideMenuGroup').click((ev: JQuery.ClickEvent) => {
				if (!this.multiOpenMenu) {
					this.hideAllMenu();
				}

				const currentTarget = ev.currentTarget as HTMLElement;
				const menuGroupId = $(currentTarget).attr('data-menu-group-id');

				$(currentTarget).next().slideToggle('fast', () => {
					this.setCookie('menuGroup_' + menuGroupId, $(currentTarget).next().is(':visible'));
				});

				return false;
			});

			menu.find('.sideMenuGroup').each((_: number, el: Element) => {
				const menuGroupId = $(el).attr('data-menu-group-id');
				const status = this.getCookie('menuGroup_' + menuGroupId);

				if (status === 'true') {
					$(el).next().show();
				} else {
					$(el).next().hide();
				}
			});
		}
	}

	/**
	 * 全メニューを隠します。
	 */
	private hideAllMenu(): void {
		const menu = this.get();
		if (menu != null) {
			menu.find("[id$='.pageList']").hide();
			menu.find('.sideMenuGroup').each((_: number, el: Element) => {
				const menuGroupId = $(el).attr('data-menu-group-id');
				this.setCookie('menuGroup_' + menuGroupId, false);
			});
		}
	}
}
