/**
 * @fileOverview QueryOrTableClassNameFieldクラスを記述したファイルです。
 */

'use strict';

import { QueryClassNameField } from './QueryClassNameField.js';

declare const logger: any;

/**
 * @class QueryOrTableClassNameField
 *
 * @extends QueryClassNameField
 */
export class QueryOrTableClassNameField extends QueryClassNameField {
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach(): void {
		super.attach();
		logger.debug('QueryOrTableClassNameField');
		logger.dir(this);
	}

	/**
	 * 関連フィールドの更新。
	 */
	public override onUpdateRelationField(): void {
		super.onUpdateRelationField();
		const form = this.getParentForm() as any;
		logger.log('form=', form);
		if (typeof form.getFieldConfig === 'function') {
			void form.getFieldConfig(this.id);
		}
	}
}
