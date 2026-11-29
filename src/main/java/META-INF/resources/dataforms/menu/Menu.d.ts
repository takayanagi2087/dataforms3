/**
 * @fileOverview {@link Menu}クラスを記述したファイルです。
 */
import { WebComponent } from '../controller/WebComponent.js';
interface MenuPage {
    url: string;
    menuTarget?: string | null;
    menuName: string;
    description: string;
}
interface MenuGroup {
    id: string | number;
    name: string;
    pageList: MenuPage[];
}
/**
 * @class Menu
 * メニュークラス。
 * <pre>
 * このクラスに対応するHTMLの記述は以下のようなものになります。
 * 以下の例はid="menu"の場合です。
 * <code>
 * 	&lt;div id=&quot;menu&quot; style=&quot;width:100%;&quot;&gt;
 *		&lt;table id=&quot;menu[0]&quot; style=&quot;width:100%;&quot;&gt;
 *			&lt;thead&gt;
 *				&lt;tr&gt;
 *					&lt;th id=&quot;menu[0].name&quot; colspan=&quot;2&quot;&gt;&lt;/th&gt;
 *				&lt;/tr&gt;
 *			&lt;/thead&gt;
 *			&lt;tbody id=&quot;menu[0].pageList&quot;&gt;
 *				&lt;tr&gt;
 *					&lt;td style=&quot;width:150px;&quot;&gt;
 *						&lt;a id=&quot;menu[0].pageList[0].url&quot;&gt;
 *							&lt;span id=&quot;menu[0].pageList[0].name&quot;&gt;Menu item&lt;/span&gt;
 *						&lt;/a&gt;
 *					&lt;/td&gt;
 *					&lt;td&gt;
 *						&lt;span id=&quot;menu[0].pageList[0].description&quot;&gt;Description&lt;/span&gt;
 *					&lt;/td&gt;
 *				&lt;/tr&gt;
 *			&lt;/tbody&gt;
 *		&lt;/table&gt;
 *	&lt;/div&gt;
 * </code>
 *
 * </pre>
 * @extends WebComponent
 */
export declare class Menu extends WebComponent {
    /**
     * メニューグループリスト。
     */
    menuGroupList: MenuGroup[];
    private menuLayout;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * メニューのレイアウト情報を取得します。
     */
    private getMenuLayout;
    /**
     * メニューの表示内容を更新します。
     */
    update(): void;
    /**
     * メニューの内容を展開したHTML作成します。
     * @param mglist メニューグループリスト.
     * @returns HTML.
     */
    private getMenuHtml;
}
export {};
//# sourceMappingURL=Menu.d.ts.map