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
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
        const menu = this.get();
        if (menu != null) {
            menu.find('.sideMenuGroup').click((ev) => {
                if (!this.multiOpenMenu) {
                    this.hideAllMenu();
                }
                const currentTarget = ev.currentTarget;
                const menuGroupId = $(currentTarget).attr('data-menu-group-id');
                $(currentTarget).next().slideToggle('fast', () => {
                    this.setCookie('menuGroup_' + menuGroupId, $(currentTarget).next().is(':visible'));
                });
                return false;
            });
            menu.find('.sideMenuGroup').each((_, el) => {
                const menuGroupId = $(el).attr('data-menu-group-id');
                const status = this.getCookie('menuGroup_' + menuGroupId);
                if (status === 'true') {
                    $(el).next().show();
                }
                else {
                    $(el).next().hide();
                }
            });
        }
    }
    /**
     * 全メニューを隠します。
     */
    hideAllMenu() {
        const menu = this.get();
        if (menu != null) {
            menu.find("[id$='.pageList']").hide();
            menu.find('.sideMenuGroup').each((_, el) => {
                const menuGroupId = $(el).attr('data-menu-group-id');
                this.setCookie('menuGroup_' + menuGroupId, false);
            });
        }
    }
}
