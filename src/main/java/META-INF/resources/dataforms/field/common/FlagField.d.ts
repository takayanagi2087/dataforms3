/**
 * @fileOverview {@link FlagField}クラスを記述したファイルです。
 */
import { CharField } from '../sqltype/CharField.js';
/**
 * @class FlagField
 * フラグフィールドクラス。
 * <pre>
 * 通常checkboxに割り当て、'0' or '1'を指定します。
 * </pre>
 * @extends CharField
 */
export declare class FlagField extends CharField {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLの要素との対応付けを行います。
     */
    attach(): void;
    /**
     * checkboxへの値設定を行います。
     * @param comp 値を設定するコンポーネント。
     * @param value 値。
     */
    setInputValue(comp: JQuery, value: string): void;
    /**
     * フィールドの値を取得します。
     * @return 0:チェックされていない場合、1:チェックされた場合。
     */
    getValue(): string | null;
    /**
     * フィールドのロック/ロック解除を行ないます。
     * @param lk ロックする場合true。
     */
    lock(lk: boolean): void;
    /**
     * 値を設定します。
     * @param flg フラグ。
     */
    setValue(flg: string | null): void;
}
//# sourceMappingURL=FlagField.d.ts.map