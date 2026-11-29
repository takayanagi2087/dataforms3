/**
 * @fileOverview {@link SideMenu}クラスを記述したファイルです。
 */
import { Menu } from '../menu/Menu.js';
/**
 * @class SideMenu
 *
 * サイドメニュークラス。
 * <pre>
 * </pre>
 * @extends Menu
 */
export declare class SideMenu extends Menu {
    /**
     * メニュー表示設定。
     */
    multiOpenMenu: boolean;
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * 全メニューを隠します。
     */
    private hideAllMenu;
}
//# sourceMappingURL=SideMenu.d.ts.map