/**
 * @fileOverview MenuTableクラスを記述したファイルです。
 */
import { EditableHtmlTable } from '../../../htmltable/EditableHtmlTable.js';
/**
 * @class MenuTable
 *
 * @extends EditableHtmlTable
 */
export declare class MenuTable extends EditableHtmlTable {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * Dataformsのメニューをロックします。
     */
    lockDataformsMenu(): void;
    /**
     * パスの入力時にパッケージを自動展開する。
     * @param ev イベント情報。
     */
    setPackageName(ev: any): void;
}
//# sourceMappingURL=MenuTable.d.ts.map