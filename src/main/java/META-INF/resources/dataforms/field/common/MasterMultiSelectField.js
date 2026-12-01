/**
 * @fileOverview {@link MasterMultiSelectField}クラスを記述したファイルです。
 */
'use strict';
import { MultiSelectField } from './MultiSelectField.js';
/**
 * @class MasterMultiSelectField
 *
 * @extends MultiSelectField
 */
export class MasterMultiSelectField extends MultiSelectField {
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
