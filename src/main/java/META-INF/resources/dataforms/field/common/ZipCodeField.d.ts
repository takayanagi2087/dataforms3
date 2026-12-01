/**
 * @fileOverview {@link ZipCodeField}クラスを記述したファイルです。
 */
import { CharField } from '../sqltype/CharField.js';
/**
 * @class ZipCodeField
 * 郵便番号フィールドクラス。
 * <pre>
 * zipcloud様のAPIを利用して住所検索をサポートしています。
 * 利用する際は以下のサイトのAPI利用規約にしたがってください。
 * https://zipcloud.ibsnet.co.jp/rule/api
 * </pre>
 * @extends CharField
 */
export declare class ZipCodeField extends CharField {
    addressFieldId: string | null;
    addressFieldId2: string | null;
    addressFieldId3: string | null;
    kanaAddressFieldId: string | null;
    kanaAddressFieldId2: string | null;
    kanaAddressFieldId3: string | null;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLの要素との対応付けを行います。
     */
    attach(): void;
    /**
     * 7桁の数字が入力されている場合"-"を付加します。
     * @param comp 郵便番号入力フィールド。
     */
    private addHyphen;
    /**
     * zipcloud様のAPIを使用して住所を検索します。
     * @param comp 郵便番号フィールドに対応したjQueryオブジェクト。
     */
    queryAddress(comp: JQuery): Promise<void>;
}
//# sourceMappingURL=ZipCodeField.d.ts.map