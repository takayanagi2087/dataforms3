/**
 * @fileOverview {@link SideMenuForm}クラスを記述したファイルです。
 */
import { MenuForm } from './MenuForm.js';
/**
 * 左側の再度メニューを表示するフォームクラスです.
 * @extends MenuForm
 */
export declare class SideMenuForm extends MenuForm {
    /**
     * サイドメニュー情報。
     */
    menuInfo: unknown;
    /**
     * メニュー。
     */
    private menu;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * ページの各エレメントとの対応付け.
     */
    attach(): void;
}
//# sourceMappingURL=SideMenuForm.d.ts.map