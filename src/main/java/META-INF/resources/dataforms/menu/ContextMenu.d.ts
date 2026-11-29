/**
 * @fileOverview {@link ContextMenu}クラスを記述したファイルです。
 */
import { WebComponent } from '../controller/WebComponent.js';
type ContextMenuItem = {
    value: string | number;
    name: string;
};
type ContextMenuEvent = MouseEvent | TouchEvent;
type ContextMenuValue = string | number | null;
/**
 * コンテキストメニュークラス。
 */
export declare class ContextMenu extends WebComponent {
    #private;
    /**
     * メニュー項目リスト。
     */
    itemList: ContextMenuItem[];
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * コンテキストメニューのHTMLを取得します。
     */
    private getHtml;
    /**
     * メニューを選択します。
     */
    select(ev: ContextMenuEvent): Promise<ContextMenuValue>;
    /**
     * コンテキストメニューを閉じます。
     */
    close(): void;
}
export {};
//# sourceMappingURL=ContextMenu.d.ts.map