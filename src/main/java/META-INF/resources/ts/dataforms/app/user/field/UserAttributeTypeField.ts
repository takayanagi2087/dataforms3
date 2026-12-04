/**
 * @fileOverview {@link UserAttributeTypeField}クラスを記述したファイルです。
 */

import { EnumTypeSingleSelectField } from '../../../field/common/EnumTypeSingleSelectField.js';


/**
 * @class UserAttributeTypeField
 * ユーザ属性フィールドクラス。
 * <pre>
 * </pre>
 * @extends EnumTypeSingleSelectField
 */
export class UserAttributeTypeField extends EnumTypeSingleSelectField {
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 * <pre>
	 * ユーザ属性を変更されたタイミングで、ユーザ属性値の選択肢を変更します。
	 * </pre>
	 */
	public override attach(): void {
		super.attach();
		this.get()!.on("change", (ev: JQuery.ChangeEvent) => {
			logger.dir(ev);
			this.setUserAttributeValueOption(
				$(ev.currentTarget)!.attr(this.getIdAttribute()) ?? '',
				$(ev.currentTarget)!.val()
			);
		});
	}

	/**
	 * ユーザ属性値の選択肢を設定します。
	 * @param id ユーザ属性のフィールドID。
	 * @param type ユーザ属性名称。
	 */
	public setUserAttributeValueOption(id: string, type: unknown): void {
		const vid = id.replace('userAttributeType', 'userAttributeValue');
		const val = this.parent.getComponent(vid);
		val.setUserAttributeType(type);
	}

	/**
	 * 値の設定を行ないます。
	 * <pre>
	 * 同時にユーザ属性値の選択肢も更新します。
	 * </pre>
	 * @param v 値。
	 */
	public override setValue(v: string | number | null): void {
		logger.log('UserAttributeTypeField setValue=' + v);
		super.setValue(v);
	}
}
