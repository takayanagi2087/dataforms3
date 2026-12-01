/**
 * @fileOverview {@link EnumOptionSingleSelectField}クラスを記述したファイルです。
 */
'use strict';
import { SingleSelectField } from './SingleSelectField.js';
/**
 * @class EnumOptionSingleSelectField
 *
 * 列挙型オプション単一選択フィールドクラス。
 * <pre>
 * 列挙型を指定し、列挙型オプションを選択します。
 * </pre>
 * @extends SingleSelectField
 */
export class EnumOptionSingleSelectField extends SingleSelectField {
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
