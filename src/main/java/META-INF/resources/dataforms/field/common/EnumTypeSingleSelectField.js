/**
 * @fileOverview {@link EnumTypeSingleSelectField}クラスを記述したファイルです。
 */
'use strict';
import { SingleSelectField } from './SingleSelectField.js';
/**
 * @class EnumTypeSingleSelectField
 *
 * 列挙型単一選択フィールドクラス。
 * <pre>
 * 列挙型グルーブを指定し、列挙型を選択します。
 * </pre>
 * @extends SingleSelectField
 */
export class EnumTypeSingleSelectField extends SingleSelectField {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
    }
}
