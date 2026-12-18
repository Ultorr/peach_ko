(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "90ea75a2-e5c3-41df-93a2-c8e9b668eda3", e._sentryDebugIdIdentifier = "sentry-dbid-90ea75a2-e5c3-41df-93a2-c8e9b668eda3");
	} catch {}
})();
import { $d1116acdf220c2da$export$35a3bebf7ef2d934 as e, $ea3928288112382f$export$439d29a4e110a164 as t, $fe21c36db05242bb$export$d7b12c4107be0d61 as n, Button as r, ButtonLink as i, Checkbox as a, CheckboxGlyph as o, Chip as s, CollapseChevron as c, CollapseRegion as l, DEFAULT_CATEGORY as u, DataTable as d, DataTableFooter as f, ENTITY_REVIEW_KINDS as ee, Ea as p, EmptyState as te, ExternalLink as ne, FIELDSET_FOOT as m, FilterGlassRows as re, FilterSearch as h, InputBase as g, LEGACY_AVATAR_IMG as _, LinkButton as v, Note as y, OpenDetailsIcon as ie, REVIEW_CATEGORIES as ae, REVIEW_DECISION_LABELS as oe, REVIEW_KEY as b, REVIEW_LABELS as x, REVIEW_QUEUES as S, REVIEW_QUEUE_LABELS as C, RadioDot as w, RadioGroup as T, Select as E, SelectItem as D, SelectItemsIcon as se, SelectionActions as O, SelectionDock as k, SortableBoardTabs as ce, TextField as A, Tooltip as le, TooltipTrigger as j, Wt as M, Xf as N, Yt as ue, __toESM as P, apiGet as de, apiSend as F, avatarInner as fe, b1 as pe, busyProps as I, canApprove as me, cardClass as L, codedText as R, commonReviewSources as he, composingKey as ge, currentReviewRow as _e, cx as z, decisionPayload as ve, decisionReceipt as ye, defaultChoice as be, enterPageSelection as xe, errorMessage as B, exitPageSelection as V, fetchReview as Se, filterReviewRows as Ce, gB as H, groupReviewRows as we, interfaceLanguage as U, isReviewCategory as Te, joinList as Ee, localTime as De, m7 as Oe, mirrorText as ke, pendingGenres as Ae, queryClient as je, quoted as Me, radioGroupKeys as Ne, radioKey as W, recordGenre as Pe, reloadReview as G, require_jsx_runtime as Fe, require_react as Ie, reviewGroupingOptions as Le, reviewQueueData as Re, reviewQueueOf as ze, reviewWindow as Be, rowEvidence as Ve, rowFieldName as He, rowSelectionOperation as Ue, rowSubject as We, rowTags as Ge, rowTitle as Ke, s7 as qe, selectReviewRange as Je, serverLabel as Ye, serverLabelList as K, settleReviewRows as Xe, submitDecision as Ze, t as q, tagLabel as J, useMutation as Qe, useNavigationOrder as $e, useOverlayScrollbar as et, usePageSelection as tt, useQuery as nt, useRectangleSelection as rt, useViewGlide as it, useWorkContextMenu as at } from "./peach-app.js";
import { Page as ot } from "./peach-app.page-QAncjzM1.js";
import { ComparisonText as st } from "./peach-app.comparison-text-5XWglozb.js";
// src/react/review/auto-landings.ts
var Y = /* @__PURE__ */ P(Ie(), 1), ct = "/api/review/auto-landings", X = "/api/review/auto-landings/revert", lt = ["review", "auto-landings"], Z = (e) => Ye(e.field_code ?? "", e.field), ut = (e) => Ye(e.label_code ?? "", e.label), dt = (e) => de(ct, e), ft = (e) => de(`${ct}?items=${encodeURIComponent(e.join("\n"))}`), pt = (e, t) => F(X, {
	items: e,
	token: t
}), mt = (e) => e.at === null ? "" : De((/* @__PURE__ */ new Date(e.at * 1e3)).toISOString()), Q = (e) => e.code || e.name || (e.asset_id ? `#${e.asset_id}` : q("manage:autoLandings.unknownVideo")), ht = (e) => e ? Me(e) : q("manage:autoLandings.emptyValue"), gt = (e) => e.tags.length ? Ee(e.tags.map(J)) : e.value, _t = (e) => e.tags.length ? q("manage:autoLandings.existingTagsKept") : q("manage:autoLandings.previousValue", { value: e.previous.length ? Ee(e.previous.map(ht)) : q("manage:autoLandings.emptyValue") });
function vt(e) {
	return [
		...e.restores.map((e) => q("manage:autoLandings.previewRestore", {
			video: Q(e),
			field: Z(e),
			current: ht(e.current),
			previous: ht(e.previous)
		})),
		...e.tags.map((e) => q("manage:autoLandings.previewRemoveTag", {
			video: Q(e),
			tag: J(e.tag)
		})),
		...e.changed.map((e) => e.gone ? q("manage:autoLandings.previewGone", {
			video: Q(e),
			field: Z(e)
		}) : q("manage:autoLandings.previewEdited", {
			video: Q(e),
			field: Z(e)
		}))
	];
}
function yt(e) {
	let t = [e.restores.length ? q("manage:autoLandings.previewRestoreCount", { count: e.restores.length }) : "", e.tags.length ? q("manage:autoLandings.previewRemoveTags", { count: e.tags.length }) : ""].filter(Boolean);
	return [
		t.length ? q("manage:autoLandings.previewRevert", {
			count: e.decisions,
			details: t.join(q("shell:format.clauseSeparator"))
		}) : q("manage:autoLandings.previewRevertNothing", { count: e.decisions }),
		e.changed.length ? q("manage:autoLandings.previewUnchanged", { count: e.changed.length }) : "",
		q("manage:autoLandings.revertBackupNote")
	].filter(Boolean).join(q("shell:format.sentenceGap"));
}
function bt(e) {
	let t = [e.restored ? q("manage:autoLandings.resultRestoreCount", { count: e.restored }) : "", e.removed_tags ? q("manage:autoLandings.resultRemovedTags", { count: e.removed_tags }) : ""].filter(Boolean);
	return t.length ? q("manage:autoLandings.resultSummaryDetails", {
		count: e.decisions,
		details: t.join(q("shell:format.clauseSeparator"))
	}) : q("manage:autoLandings.resultSummary", { count: e.decisions });
}
// src/react/review/auto-landings-card.tsx
var $ = Fe(), xt = q("manage:autoLandings.description");
function St({ item: e, openItem: n }) {
	let r = e.asset_id && !e.gone ? () => n(e.asset_id) : void 0;
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsxs)("button", {
			type: "button",
			disabled: !r,
			onClick: r,
			className: "flex aspect-card-cover w-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-media-placeholder outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring disabled:cursor-default",
			children: [e.preview_url ? /* @__PURE__ */ (0, $.jsx)("img", {
				src: e.preview_url,
				alt: "",
				loading: "lazy",
				className: "size-full object-cover"
			}) : /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: q("manage:shared.noCover")
			}), /* @__PURE__ */ (0, $.jsx)(t, { children: q("manage:autoLandings.openVideo", { name: Q(e) }) })]
		}), /* @__PURE__ */ (0, $.jsxs)("span", {
			className: "flex min-w-0 flex-1 flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, $.jsxs)("span", {
				className: "truncate text-body-medium text-text-primary",
				children: [Q(e), e.assets > 1 ? /* @__PURE__ */ (0, $.jsx)("small", {
					className: "ml-1 text-caption-1-regular text-text-secondary",
					children: q("manage:autoLandings.fileCount", { count: e.assets })
				}) : null]
			}), /* @__PURE__ */ (0, $.jsx)("small", {
				title: e.name,
				className: "truncate text-caption-1-regular text-text-secondary",
				children: e.gone ? q("manage:autoLandings.videoGone") : e.name
			})]
		})]
	});
}
function Ct({ item: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 flex-col gap-0.5",
		children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			title: gt(e),
			className: "truncate text-body-regular text-text-primary",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-text-secondary",
				children: q("shell:format.labelPrefix", { label: Z(e) })
			}), gt(e)]
		}), /* @__PURE__ */ (0, $.jsx)("small", {
			title: _t(e),
			className: "truncate text-caption-1-regular text-text-secondary",
			children: _t(e)
		})]
	});
}
function wt({ locked: e, openItem: t, toast: n }) {
	let [r, i] = (0, Y.useState)([]), [a, o] = (0, Y.useState)(null), s = nt({
		queryKey: lt,
		queryFn: ({ signal: e }) => dt(e)
	}), c = s.data?.items ?? [], l = (e) => {
		let t = null, n = null;
		return {
			key: "revert",
			label: q("manage:autoLandings.revertSelected", { count: e }),
			reversal: "irreversible",
			confirm: async (e) => (t = await ft(e.map((e) => e.item_key)), {
				title: q("manage:autoLandings.revertTitle"),
				body: yt(t),
				items: vt(t),
				confirmLabel: q("manage:shared.revert")
			}),
			run: async () => {
				n = await pt(t.items, t.token), o(n), je.invalidateQueries({ queryKey: b });
			},
			receipt: () => n ? bt(n) : ""
		};
	}, u = {
		receipt: n,
		failure: (e) => n(B(e))
	};
	if (!c.length && !a && !s.isError) return null;
	let f = [
		{
			id: "work",
			label: q("manage:shared.video"),
			width: 300,
			min: 240,
			value: (e) => Q(e),
			render: (e) => /* @__PURE__ */ (0, $.jsx)(St, {
				item: e,
				openItem: t
			})
		},
		{
			id: "written",
			label: q("manage:autoLandings.columnWritten"),
			width: 320,
			min: 220,
			value: (e) => `${Z(e)}${gt(e)}`,
			filter: { values: Z },
			render: (e) => /* @__PURE__ */ (0, $.jsx)(Ct, { item: e })
		},
		{
			id: "rule",
			label: q("manage:autoLandings.columnRule"),
			width: 142,
			min: 100,
			value: ut,
			filter: { values: ut },
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				title: ut(e),
				className: "block truncate text-body-2-regular text-text-secondary",
				children: ut(e)
			})
		},
		{
			id: "at",
			label: q("manage:autoLandings.columnTime"),
			width: 152,
			min: 132,
			value: (e) => e.at ?? 0,
			filter: {
				range: "timestamp",
				value: (e) => e.at
			},
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				title: e.batch,
				className: "whitespace-nowrap tabular-nums text-caption-1-regular text-text-secondary",
				children: mt(e) || q("manage:autoLandings.timeUnknown")
			})
		}
	];
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-labelledby": "auto-landings-title",
		className: "flex flex-col gap-4",
		children: [a ? /* @__PURE__ */ (0, $.jsxs)(y, {
			tone: "success",
			title: bt(a),
			children: [/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-2-regular",
				children: q("manage:autoLandings.backupDone", { path: a.backup })
			}), a.changed.length ? /* @__PURE__ */ (0, $.jsxs)("p", {
				className: "flex flex-wrap items-center gap-x-2 gap-y-1 text-body-2-regular",
				children: [q("manage:autoLandings.leftUnchanged", { count: a.changed.length }), a.changed.map((e) => e.gone ? /* @__PURE__ */ (0, $.jsx)("span", {
					className: "text-text-secondary",
					children: q("manage:autoLandings.deletedAsset", { id: e.asset_id })
				}, `${e.asset_id}:${e.field}`) : /* @__PURE__ */ (0, $.jsx)(v, {
					size: "small",
					onClick: () => t(e.asset_id),
					children: Q(e)
				}, `${e.asset_id}:${e.field}`))]
			}) : null]
		}) : null, s.isError ? /* @__PURE__ */ (0, $.jsx)(y, {
			tone: "error",
			title: q("manage:autoLandings.loadFailed"),
			children: B(s.error)
		}) : c.length ? /* @__PURE__ */ (0, $.jsx)(d, {
			preferenceId: "auto-landings",
			label: q("manage:autoLandings.title"),
			items: c,
			columns: f,
			title: q("manage:autoLandings.title"),
			titleId: "auto-landings-title",
			unit: q("manage:autoLandings.unit"),
			description: xt,
			searchText: (e) => [
				Q(e),
				Z(e),
				gt(e),
				ut(e)
			].join(" "),
			rowId: (e) => e.item_key,
			rowLabel: (e) => `${Q(e)} ${Z(e)}`,
			selected: r,
			onSelected: i,
			contextOperations: ({ asset_id: e, gone: n }) => e && !n ? [{
				id: "open",
				label: q("catalog:mediaActions.open"),
				icon: ie,
				run: () => t(e)
			}] : [],
			actions: (t, n) => [{
				action: l(t.length),
				items: t,
				host: u,
				disabled: e,
				done: n,
				rowAction: {
					label: q("manage:shared.revert"),
					icon: pe
				}
			}]
		}) : null]
	});
}
// src/react/review/bulk-toolbar.tsx
function Tt(e) {
	let { groupOptions: t, groupBy: n, onGroupBy: i, groups: a, filter: o, onFilter: s, pageKeys: c, allKeys: l = c, selected: u, onSelected: d, selectedRows: f, metadata: ee, busy: p, feedback: te, onUnifySource: ne, actions: m, queueView: g = "pending", queueCounts: _, onQueueChange: v, locked: y, fields: ie, fieldFilter: ae, onFieldFilter: oe, search: b = "", onSearch: x } = e, w = c.length > 0 || !!x && !!b, T = c.filter((e) => u.has(e)), O = T.length > 0 && T.length === c.length, ce = l.length > c.length && l.every((e) => u.has(e)), A = he(f), le = ee && f.some((e) => (e.candidates?.length || 0) > 1), j = A.length ? q("manage:reviewToolbar.sourceForAll") : q("manage:reviewToolbar.noCommonSource"), M = (0, Y.useRef)(null), N = (0, Y.useRef)(null), ue = (0, Y.useRef)(null), [P, de] = (0, Y.useState)(!1), F = it(M, N, "[data-entity-state][aria-checked=\"true\"]", g);
	return (0, Y.useLayoutEffect)(() => {
		let e = N.current, t = ue.current, n = e?.parentElement, r = e?.closest("[data-review-filter]");
		if (!e || !t || !n || !r) return;
		let i = () => de(t.offsetHeight > 0 && Math.abs(n.getBoundingClientRect().top - t.getBoundingClientRect().top) < 1), a = new ResizeObserver(i);
		for (let n of [
			r,
			e,
			t
		]) a.observe(n);
		return i(), () => a.disconnect();
	}, []), /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(re, {
		label: q("manage:reviewToolbar.filters"),
		topLabel: q("manage:reviewToolbar.processingStatus"),
		attrs: { "data-review-filter": "" },
		className: "mb-0 flex-row flex-wrap",
		topClassName: "max-w-full flex-none",
		bottomClassName: w ? "min-h-12 max-w-full flex-none [&>*]:shrink-0" : "hidden",
		bottomRef: ue,
		panes: /* @__PURE__ */ (0, $.jsx)("span", {
			ref: M,
			"data-view-glide": "",
			"aria-hidden": "true"
		}),
		top: /* @__PURE__ */ (0, $.jsxs)("div", {
			ref: N,
			role: "radiogroup",
			"aria-label": q("manage:reviewToolbar.reviewStatus"),
			"data-entity-states": "",
			onPointerLeave: F.leave,
			onKeyDown: Ne,
			children: [S.map((e) => /* @__PURE__ */ (0, $.jsxs)("button", {
				type: "button",
				"data-entity-state": e,
				"data-entity-press": "",
				disabled: p,
				...W(g === e),
				onPointerEnter: F.hover,
				onClick: () => {
					e !== g && v(e);
				},
				children: [
					/* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": `review.queue.${e}`,
						children: C[e]
					}),
					" ",
					/* @__PURE__ */ (0, $.jsx)("span", {
						className: "ms-1.5 tabular-nums text-caption-1-medium text-text-secondary",
						children: _ ? _[e].toLocaleString() : /* @__PURE__ */ (0, $.jsx)("span", {
							className: "skeleton-sheen inline-block h-3.5 w-4 rounded-md align-middle",
							"aria-hidden": !0
						})
					})
				]
			}, e)), /* @__PURE__ */ (0, $.jsx)("span", {
				"data-entity-sep": "",
				"aria-hidden": "true",
				className: P ? void 0 : "invisible"
			})]
		}),
		bottom: w ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [x ? /* @__PURE__ */ (0, $.jsx)(h, {
			compact: !0,
			label: q("manage:reviewPage.search"),
			value: b,
			onQuery: x
		}) : null, c.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
			ee && ie.length ? /* @__PURE__ */ (0, $.jsxs)(E, {
				"aria-label": q("manage:reviewToolbar.filterField"),
				size: "sm",
				prefix: /* @__PURE__ */ (0, $.jsx)("span", {
					"data-copy-key": "review.filter.field",
					className: "pointer-events-auto",
					children: q("manage:reviewToolbar.field")
				}),
				selectedKey: ae || "*",
				isDisabled: p,
				onSelectionChange: (e) => {
					e !== null && oe(String(e) === "*" ? "" : String(e));
				},
				children: [/* @__PURE__ */ (0, $.jsx)(D, {
					id: "*",
					children: q("manage:shared.all")
				}), ie.map((e) => /* @__PURE__ */ (0, $.jsx)(D, {
					id: e.key,
					children: `${e.title} · ${e.rows.length}`
				}, e.key))]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(E, {
				"aria-label": q("manage:reviewToolbar.groupBy"),
				size: "sm",
				selectedKey: n,
				onSelectionChange: (e) => {
					e !== null && i(String(e));
				},
				children: t.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(D, {
					id: e,
					children: t
				}, e))
			}),
			a.length > 1 ? /* @__PURE__ */ (0, $.jsxs)(E, {
				"aria-label": q(n === "field" ? "manage:reviewToolbar.filterFieldGroup" : "manage:reviewToolbar.filterGroup"),
				size: "sm",
				prefix: q("manage:reviewToolbar.group"),
				selectedKey: o || "*",
				onSelectionChange: (e) => {
					e !== null && s(String(e) === "*" ? "" : String(e));
				},
				children: [/* @__PURE__ */ (0, $.jsx)(D, {
					id: "*",
					children: q("manage:shared.all")
				}), a.map((e) => /* @__PURE__ */ (0, $.jsx)(D, {
					id: e.key,
					children: `${e.title} · ${e.rows.length}`
				}, e.key))]
			}) : null,
			y ? null : /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				leadingIcon: se,
				disabled: p,
				onClick: () => {
					let e = new Set(u);
					for (let t of c) O ? e.delete(t) : e.add(t);
					d(e);
				},
				children: q(O ? "manage:reviewToolbar.clearSelection" : o ? "manage:reviewToolbar.selectGroup" : "manage:reviewToolbar.selectPage")
			}),
			y || l.length <= c.length || ce ? null : /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				disabled: p,
				onClick: () => d(/* @__PURE__ */ new Set([...u, ...l])),
				children: q("manage:reviewToolbar.selectAll", { count: l.length })
			})
		] }) : null] }) : null
	}), /* @__PURE__ */ (0, $.jsxs)(k, {
		label: q("manage:reviewToolbar.selectedDock"),
		visible: !y && u.size > 0,
		count: q("manage:reviewToolbar.selectedCount", { count: u.size }),
		actions: m,
		leading: le && g !== "ignored" ? /* @__PURE__ */ (0, $.jsxs)(E, {
			"aria-label": q("manage:reviewToolbar.sourceForAll"),
			size: "sm",
			selectedKey: "",
			isDisabled: p || !A.length,
			onSelectionChange: (e) => {
				e !== null && e !== "" && ne(String(e));
			},
			children: [/* @__PURE__ */ (0, $.jsx)(D, {
				id: "",
				children: j
			}), A.map((e) => /* @__PURE__ */ (0, $.jsx)(D, {
				id: e,
				children: e
			}, e))]
		}) : null,
		children: [/* @__PURE__ */ (0, $.jsx)(r, {
			variant: "ghost",
			size: "small",
			disabled: p,
			onClick: V,
			children: q("manage:reviewToolbar.deselect")
		}), te ? /* @__PURE__ */ (0, $.jsx)("p", {
			role: "status",
			className: "w-full text-body-2-regular text-text-secondary",
			children: te
		}) : null]
	})] });
}
// src/react/boardui/components/base/radio/radio-card.tsx
function Et({ className: e, title: t, description: r, ref: i, ...a }) {
	return /* @__PURE__ */ (0, $.jsx)(n, {
		ref: i,
		...a,
		className: (t) => z("group flex w-full items-center justify-between gap-3 rounded-2lg border border-border-button-default py-3 pe-5 ps-4 select-none", "transition-colors duration-150 ease", t.isHovered && !t.isDisabled ? "bg-background-primary-hover" : "bg-background-primary-default", t.isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer", typeof e == "function" ? e(t) : e),
		children: (e) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			className: "flex min-w-0 flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "truncate text-body-medium text-text-primary",
				children: t
			}), r != null && /* @__PURE__ */ (0, $.jsx)("span", {
				className: "truncate text-body-regular text-text-secondary",
				children: r
			})]
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			className: "flex shrink-0 items-center py-1",
			children: /* @__PURE__ */ (0, $.jsx)(w, {
				size: "md",
				selected: e.isSelected,
				focusVisible: e.isFocusVisible
			})
		})] })
	});
}
var Dt = {
	title: {
		"「お前の帰りをずっと待っていたよ」久しぶりに再会した大嫌いな義父がゴミ部屋の異臭オヤジと化していた…溜まりきった異常性欲チ○ポで抜かずの連撃中出しレ×プ オレ嫁として孕むまで監禁家族計画 美園和花": "‘네가 돌아오기만을 기다렸어.’ 오랜만에 다시 만난, 너무나 싫었던 시아버지는 쓰레기 방에서 악취를 풍기는 노인이 되어 있었다… 비정상적인 성욕으로 가득 찬 성○로 빼지 않고 연달아 질내 사정하는 강×. 자신의 아내로 삼아 임신할 때까지 감금하는 가족계획 — 미소노 와카",
		"【無】《7⽇間限定》モデル体型のサバサバ系ドM美女♥清楚な顔の下に隠れたドスケベ本性が爆発するギャップシーン全開生SEX!!※特典高画質＆未公開シーン": "【무수정】《7일 한정》모델 체형에 털털한 성격의 극M 미녀♥ 청순한 얼굴 뒤에 숨겨진 음란한 본성이 폭발하는 반전 장면 가득한 노콘 섹스!! ※ 고화질 특전 및 미공개 장면",
		"【無】モデル体型のサバサバ系ドM美女♥清楚な顔の下に隠れたドスケベ本性が爆発するギャップシーン全開生SEX!!※特典高画質＆未公開シーン": "【무수정】모델 체형에 털털한 성격의 극M 미녀♥ 청순한 얼굴 뒤에 숨겨진 음란한 본성이 폭발하는 반전 장면 가득한 노콘 섹스!! ※ 고화질 특전 및 미공개 장면",
		"競泳水着から浮き出る巨乳に発情サル化した絶倫生徒の追撃中出し輪●50発射で爆乳ガクブルイキまくったJカップ水泳部顧問 篠真有": "경기용 수영복 위로 드러나는 큰 가슴에 발정한 정력 넘치는 학생들의 연이은 질내 사정 윤● 50발에 몸을 떨며 절정을 거듭하는 J컵 수영부 지도교사 — 시노 마유",
		"母性溢れる優し～いお姉ちゃんがおっぱいチューチューちんちんヌキヌキ甘やかしてくれる世界一気持ちいい授乳プレイ 小日向みゆう": "모성애 넘치는 다정한 누나가 젖을 빨게 해 주고 성기를 자극하며 응석을 받아 주는, 세상에서 가장 기분 좋은 수유 플레이 — 코히나타 미유",
		"美しすぎるIcupがノーブラだったりポロリしたり! 隙だらけ着衣巨乳お姉さん": "너무나 아름다운 I컵, 노브라에 아찔한 노출까지! 빈틈 많은 옷 입은 거유 누나",
		"新人NO.1STYLE 水卜さくらAVデビュー": "신인 넘버원 스타일 — 미우라 사쿠라 AV 데뷔",
		"新人NO.1STYLE 水トさくらAVデビュー": "신인 넘버원 스타일 — 미우라 사쿠라 AV 데뷔",
		"完全期間限定【顔出し】春から女子アナ。Gカップ美女と秘密のデートで初ハメ撮り": "기간 한정 공개【얼굴 공개】봄부터 아나운서가 되는 G컵 미녀. 비밀 데이트에서 처음 찍는 성관계 영상",
		"異世界から召喚されたとろけるLcupのメイド 田野憂": "이세계에서 소환된, 사르르 녹을 듯한 L컵 메이드 — 타노 유",
		"彼女、彼女の妹との温泉旅行で妹の方が二人きりになるたびに甘え密着ボディタッチからのおねだりキッス、 たまらず勃起するとジュボジュボしゃぶり始め暴発寸前チ●ポを色んな体位でハメてきて意のままに大量射精しちゃう恥ずかしい僕。 川越にこ": "여자친구와 그 여동생과 떠난 온천 여행. 여동생은 단둘이 될 때마다 응석을 부리며 몸을 밀착하고 키스를 조른다. 참지 못하고 발기하자 성기를 빨기 시작하고, 사정 직전의 성●를 여러 체위로 받아들인다. 그녀가 이끄는 대로 대량 사정해 버리는 부끄러운 나 — 카와고에 니코",
		"嫌いな義父に夜這いされて...": "싫어하는 시아버지가 밤중에 몰래 덮쳐 와서…",
		"真正中出し12発！ 中出しファン感謝祭 加藤ももか": "진짜 질내 사정 12발! 질내 사정 팬 감사제 — 카토 모모카",
		"キャットウォーク ポイズン 123 なまイキ！ : 佐伯ゆきな": "캣워크 포이즌 123 — 건방진 그녀, 노콘 절정! : 사에키 유키나",
		"そらせんせー☆強制種付け編☆「中出しちゃイヤぁ…！中に出したこと無いのぉ…(涙)」ドＳ痴女の神パイ保*さんが必死に懇願♪容赦ない逆襲のナマ姦鬼ピストンにアクメ止まらず子宮らぶキュン♡ザーメンごくごく♪": "소라 선생님☆강제 임신 편☆ ‘안에 사정하면 안 돼…! 안에 받아 본 적 없단 말이야…(눈물)’ 극S 치녀인, 환상적인 가슴의 ‘保*さん’이 필사적으로 애원한다♪ 가차 없는 역습의 노콘 격렬한 피스톤에 절정이 멈추지 않고 자궁이 두근두근♡ 정액을 꿀꺽꿀꺽♪",
		ヒメカノ: "공주 같은 여자친구"
	},
	director: {
		肉尊: "니쿠손",
		赤井彗星: "아카이 스이세이",
		宝瀬博教: "호세 히로미치",
		"TAKE-D": "타케디",
		U吉: "유키치"
	},
	label: {
		情熱ハメしろ倶楽部: "정열 하메시로 클럽",
		"ABSOLUTELY PERFECT": "앱솔루틀리 퍼펙트",
		"MOODYZ DIVA": "무디즈 디바",
		"MOODYZ ニュージーニアス": "무디즈 뉴 지니어스",
		"S1 NO.1 STYLE": "에스원 넘버원 스타일",
		"SOD star": "에스오디 스타",
		"ぱこニャン！": "파코냥!",
		レスQ隊: "레스큐대"
	}
};
// src/react/review/candidate-form.tsx
function Ot({ field: e, value: t, reference: n }) {
	let r = e === "title" || e === "original_title" ? Dt.title : e === "director" ? Dt.director : e === "label" ? Dt.label : void 0, i = U === "ko" && r && Object.hasOwn(r, t) ? r[t] : void 0, a = /* @__PURE__ */ (0, $.jsx)(st, {
		field: e,
		value: t,
		reference: n
	});
	return i ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-1",
		"data-review-translated-evidence": e,
		children: [/* @__PURE__ */ (0, $.jsx)("p", {
			lang: "ko",
			className: "break-keep",
			children: i
		}), /* @__PURE__ */ (0, $.jsxs)("p", {
			className: "text-caption-1-regular text-text-secondary",
			children: [/* @__PURE__ */ (0, $.jsxs)("span", { children: [q("manage:reviewCandidate.sourceOriginal"), ": "] }), a]
		})]
	}) : a;
}
var kt = {
	title: q("manage:shared.title"),
	original_title: q("manage:reviewCandidate.originalTitle"),
	runtime: q("manage:reviewCandidate.sourceRuntime"),
	director: q("manage:reviewCandidate.director"),
	label: q("manage:reviewCandidate.label"),
	poster_url: q("manage:reviewCandidate.poster"),
	cover_url: q("manage:shared.cover"),
	screenshot_urls: q("manage:reviewCandidate.screenshots"),
	trailer_url: q("manage:reviewCandidate.trailer")
}, At = "reviewgenretags";
function jt({ tags: e }) {
	return e.length ? /* @__PURE__ */ (0, $.jsx)("datalist", {
		id: At,
		children: e.map((e) => /* @__PURE__ */ (0, $.jsx)("option", { value: J(e) }, e))
	}) : null;
}
function Mt({ candidate: e, row: t }) {
	let [n, i] = (0, Y.useState)(!1), a = (0, Y.useId)(), o = Object.entries(e.catalog_evidence || {}).filter(([, e]) => e && e.display_value);
	return o.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "min-w-0",
		children: [/* @__PURE__ */ (0, $.jsxs)(r, {
			variant: "secondary",
			size: "small",
			leadingIcon: c,
			"aria-expanded": n,
			"aria-controls": a,
			"aria-label": q(n ? "manage:reviewCandidate.collapseEvidence" : "manage:reviewCandidate.expandEvidence", { source: e.source || q("manage:reviewCandidate.thisSource") }),
			onClick: () => i(!n),
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "review.card.source_evidence",
				children: q("manage:reviewCandidate.sourceEvidence")
			}), ` · ${o.length}`]
		}), /* @__PURE__ */ (0, $.jsx)(l, {
			id: a,
			open: n,
			children: /* @__PURE__ */ (0, $.jsx)("dl", {
				className: "flex min-w-0 flex-col gap-2 px-3 pt-2 pb-1",
				children: o.map(([n, r]) => /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex min-w-0 flex-wrap gap-x-2",
					children: [
						/* @__PURE__ */ (0, $.jsx)("dt", {
							className: "text-caption-1-regular text-text-tertiary",
							children: kt[n] || n
						}),
						/* @__PURE__ */ (0, $.jsx)("dd", {
							className: "min-w-0 text-body-2-regular break-words text-text-primary",
							children: /* @__PURE__ */ (0, $.jsx)(Ot, {
								field: n,
								value: R(r, "display_value"),
								reference: n === t.field && t.current_value ? t.current_value : R(t.candidates?.find((t) => t.candidate_key !== e.candidate_key && t.catalog_evidence?.[n]?.display_value)?.catalog_evidence?.[n], "display_value")
							})
						}),
						K(r.warnings, r.warning_codes, r.warning_params).map((e) => /* @__PURE__ */ (0, $.jsx)("small", {
							className: "w-full text-caption-1-regular text-status-yellow-text",
							children: e
						}, e))
					]
				}, n))
			})
		})]
	}) : null;
}
function Nt(e) {
	let t = e.content_id || e.provider_id;
	return `${e.source || q("manage:reviewQueue.unspecifiedSource")}${e.official ? ` · ${q("manage:reviewCandidate.officialFirst")}` : ""}${t ? ` · ID ${t}` : ""}`;
}
function Pt({ candidate: e, reference: t, field: n }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 flex-col gap-2 whitespace-normal wrap-anywhere",
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-regular text-text-primary",
			children: /* @__PURE__ */ (0, $.jsx)(st, {
				field: n,
				value: e.display_value || "",
				reference: t
			})
		}), K(e.warnings, e.warning_codes, e.warning_params).map((e) => /* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-2-regular text-status-yellow-text",
			children: e
		}, e))]
	});
}
function Ft({ row: e, fieldName: t, value: n, onChange: r, locked: i }) {
	let a = e.candidates || [];
	return a.length ? a.length === 1 ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-2 rounded-2lg bg-background-primary-default px-4 py-3",
			children: [/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-medium text-text-primary",
				children: Nt(a[0])
			}), /* @__PURE__ */ (0, $.jsx)(Pt, {
				field: e.field,
				candidate: a[0],
				reference: e.current_value || void 0
			})]
		}), /* @__PURE__ */ (0, $.jsx)(Mt, {
			candidate: a[0],
			row: e
		})]
	}) : /* @__PURE__ */ (0, $.jsx)(T, {
		"aria-label": q("manage:reviewCandidate.sourceFor", { field: t || q("manage:scanFetch.slowWhatMetadata") }),
		value: n,
		isDisabled: i,
		onChange: r,
		children: /* @__PURE__ */ (0, $.jsx)("div", {
			className: "flex min-w-0 flex-col gap-3",
			children: a.map((t) => /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-1",
				children: [/* @__PURE__ */ (0, $.jsx)(Et, {
					value: t.candidate_key,
					className: "relative items-start",
					title: /* @__PURE__ */ (0, $.jsx)("span", {
						title: Nt(t),
						children: Nt(t)
					}),
					description: /* @__PURE__ */ (0, $.jsx)(Pt, {
						field: e.field,
						candidate: t,
						reference: e.current_value || a.find((e) => e.candidate_key !== t.candidate_key)?.display_value
					})
				}), /* @__PURE__ */ (0, $.jsx)(Mt, {
					candidate: t,
					row: e
				})]
			}, t.candidate_key))
		})
	}) : null;
}
function It({ genre: e, tags: t, locked: n, toast: i }) {
	let [a, o] = (0, Y.useState)(""), [s, c] = (0, Y.useState)(""), l = Qe({
		mutationFn: (t) => Pe(e, t),
		onSuccess: async (t, n) => {
			t.ok ? (i(n ? q("manage:reviewCandidate.mapped", {
				genre: e,
				tag: J(n)
			}) : q("manage:reviewCandidate.markedNonContent", { genre: e })), await G()) : c(t.error || q("manage:reviewCandidate.mapRejected"));
		},
		onError: (e) => c(B(e))
	}), u = () => {
		let e = a.trim();
		e ? (c(""), l.mutate(t.find((t) => t === e) || t.find((t) => J(t) === e) || e)) : c(q("manage:reviewCandidate.tagRequired"));
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-wrap items-center gap-2",
		children: [
			/* @__PURE__ */ (0, $.jsx)("b", {
				lang: "ja",
				className: "text-body-medium text-text-primary",
				children: e
			}),
			/* @__PURE__ */ (0, $.jsx)(A, {
				"aria-label": q("manage:reviewCandidate.tagFor", { genre: e }),
				value: a,
				onChange: o,
				maxLength: 40,
				isDisabled: n || l.isPending,
				className: "min-w-40 flex-1",
				children: /* @__PURE__ */ (0, $.jsx)(g, {
					size: "small",
					list: t.length ? At : void 0,
					autoComplete: "off",
					placeholder: q("manage:reviewCandidate.tagPlaceholder"),
					onKeyDown: (e) => {
						e.key !== "Enter" || ge(e.nativeEvent) || (e.preventDefault(), u());
					}
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				disabled: n || l.isPending,
				onClick: u,
				children: q("manage:reviewCandidate.map")
			}),
			/* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				disabled: n || l.isPending,
				onClick: () => {
					c(""), l.mutate("");
				},
				children: q("manage:reviewCandidate.notContent")
			}),
			s ? /* @__PURE__ */ (0, $.jsx)(y, {
				tone: "error",
				className: "w-full",
				children: s
			}) : null
		]
	});
}
function Lt({ row: e, tags: t, locked: n, toast: r }) {
	let i = Ae(e);
	return i.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
		role: "group",
		"aria-label": q("manage:reviewCandidate.unmappedGenres"),
		className: "flex flex-col gap-2 border-t border-separator-border pt-4",
		children: [/* @__PURE__ */ (0, $.jsx)("h5", {
			className: "text-body-2-medium text-text-secondary",
			children: q("manage:reviewCandidate.unmappedGenresCount", { count: i.length })
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			role: "list",
			className: "flex flex-col",
			children: i.map((e, i) => /* @__PURE__ */ (0, $.jsx)("div", {
				role: "listitem",
				className: z("py-3 first:pt-0 last:pb-0", i && "border-t border-separator-border"),
				children: /* @__PURE__ */ (0, $.jsx)(It, {
					genre: e,
					tags: t,
					locked: n,
					toast: r
				})
			}, e))
		})]
	}) : null;
}
// src/react/review/review-evidence.tsx
var Rt = (e = "") => /^https?:\/\//i.test(e) ? e : "", zt = (e = "") => Rt(e) || (e.startsWith("/") && !e.startsWith("//") ? e : "");
function Bt({ url: e }) {
	let t = zt(e || "");
	return /* @__PURE__ */ (0, $.jsx)(Vt, { source: t }, t);
}
function Vt({ source: e }) {
	let [t, n] = (0, Y.useState)("idle");
	return (0, Y.useEffect)(() => {
		if (t !== "loading") return;
		let e = setTimeout(() => n("failed"), 3e4);
		return () => clearTimeout(e);
	}, [t]), /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "relative flex h-review-image items-center justify-center overflow-hidden rounded-surface bg-background-secondary-default",
		children: [t === "loading" ? /* @__PURE__ */ (0, $.jsx)("span", {
			role: "status",
			"aria-busy": "true",
			"aria-label": q("manage:reviewEvidence.loadingImage"),
			"data-skeleton": "",
			className: "absolute inset-0 skeleton-sheen"
		}) : null, e && (t === "loading" || t === "ready") ? /* @__PURE__ */ (0, $.jsx)("img", {
			src: e,
			alt: q("manage:reviewEvidence.candidateImageAlt"),
			referrerPolicy: "no-referrer",
			decoding: "async",
			className: z("size-full object-contain", t === "loading" && "invisible"),
			onLoad: () => n("ready"),
			onError: () => n("failed")
		}) : e ? /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex flex-col items-center gap-2",
			children: [t === "failed" ? /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-body-2-regular text-text-secondary",
				children: q("manage:reviewEvidence.imageNotFound")
			}) : null, /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				"aria-label": t === "failed" ? q("manage:reviewEvidence.retryImage") : void 0,
				onClick: () => n("loading"),
				children: q(t === "failed" ? "manage:shared.retryNow" : "manage:reviewEvidence.viewImage")
			})]
		}) : /* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-body-2-regular text-text-secondary",
			children: q("manage:reviewEvidence.imageNotFound")
		})]
	});
}
function Ht({ asset: e, openItem: n }) {
	let i = e.name || "";
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsxs)("button", {
			type: "button",
			onClick: () => n(e.id),
			className: "flex aspect-card-cover w-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-2lg bg-media-placeholder outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",
			children: [e.preview_url ? /* @__PURE__ */ (0, $.jsx)("img", {
				src: e.preview_url,
				alt: "",
				loading: "lazy",
				className: "size-full object-cover"
			}) : /* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: q("manage:shared.noCover")
			}), /* @__PURE__ */ (0, $.jsx)(t, { children: q("manage:reviewEvidence.openOriginalNamed", { name: i }) })]
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col items-start gap-1",
			children: [/* @__PURE__ */ (0, $.jsx)("b", {
				title: i,
				className: "w-full truncate text-body-medium text-text-primary",
				children: e.code || i || q("manage:reviewEvidence.originalVideo")
			}), /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				leadingIcon: ie,
				onClick: () => n(e.id),
				children: q("manage:reviewEvidence.openOriginal")
			})]
		})]
	});
}
function Ut({ kind: e, name: t, works: n, avatar: r, openEntity: i }) {
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsx)("button", {
			type: "button",
			"aria-label": q("manage:reviewEvidence.openCreator", { name: t }),
			onClick: () => i(e, t),
			className: z("relative inline-grid size-11 shrink-0 cursor-pointer place-items-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-secondary outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring", _),
			dangerouslySetInnerHTML: { __html: r }
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 flex-col items-start",
			children: [/* @__PURE__ */ (0, $.jsx)("button", {
				type: "button",
				onClick: () => i(e, t),
				"data-inline-action": "",
				className: "max-w-full cursor-pointer truncate text-body-medium text-text-primary",
				children: t
			}), n ? /* @__PURE__ */ (0, $.jsx)("small", {
				className: "tabular-nums text-body-2-regular text-text-secondary",
				children: q("manage:reviewEvidence.videoCount", { count: n })
			}) : null]
		})]
	});
}
function Wt({ row: e, openItem: t, openEntity: n, onReveal: a, revealing: o, note: s }) {
	let c = Rt(e.profile_url || ""), l = (e.preview_assets || []).slice(0, 6), u = Math.max(0, Number(e.video_count || e.videos || 0));
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		className: "flex flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, $.jsx)("h5", {
				className: "text-body-medium text-text-primary",
				children: q("manage:reviewEvidence.pendingPerson", { name: e.babepedia_name || q("manage:reviewEvidence.unlabeled") })
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [c ? /* @__PURE__ */ (0, $.jsx)(i, {
					"data-button-link": "",
					variant: "secondary",
					size: "small",
					trailingIcon: M,
					href: c,
					target: "_blank",
					rel: "noopener noreferrer",
					children: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-external-link-label": "",
						children: q("manage:reviewEvidence.sourceProfile")
					})
				}) : null, /* @__PURE__ */ (0, $.jsx)(r, {
					variant: "secondary",
					size: "small",
					onClick: () => n("creator", e.creator || ""),
					children: q("manage:reviewEvidence.viewAllVideos", { count: u })
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)(Bt, { url: e.preview_url }),
			l.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("h5", {
				className: "text-body-medium text-text-primary",
				children: q("manage:reviewEvidence.localSamples")
			}), /* @__PURE__ */ (0, $.jsx)("ul", {
				className: "flex flex-col gap-1",
				children: l.map((e) => /* @__PURE__ */ (0, $.jsxs)("li", {
					className: "flex min-w-0 items-center gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(r, {
						variant: "ghost",
						size: "small",
						className: "min-w-0",
						onClick: () => t(e.id),
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							title: e.name,
							className: "block max-w-full truncate",
							children: e.name
						})
					}), /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "ghost",
						size: "small",
						"aria-label": q("manage:reviewEvidence.revealNamed", { name: e.name }),
						...I(o === e.id),
						onClick: () => a(e.id),
						children: q("manage:reviewEvidence.fileLocation")
					})]
				}, e.id))
			})] }) : /* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-2-regular text-text-secondary",
				children: q("manage:reviewEvidence.noLocalSamples")
			}),
			s ? /* @__PURE__ */ (0, $.jsx)(y, {
				tone: "error",
				children: s
			}) : null
		]
	});
}
function Gt({ assets: e, picked: n, onPicked: r, locked: i }) {
	let [a, s] = (0, Y.useState)(null), c = new Set(n), l = (t, n) => {
		if (i) return;
		let o = new Set(c);
		if (n && a !== null) {
			let [n, r] = [Math.min(a, t), Math.max(a, t)];
			for (let t = n; t <= r; t++) o.add(e[t].id);
		} else {
			let n = e[t].id;
			o.has(n) ? o.delete(n) : o.add(n);
		}
		s(t), r(e.filter((e) => o.has(e.id)).map((e) => e.id));
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, $.jsx)(O, {
			prefix: /* @__PURE__ */ (0, $.jsx)("span", {
				className: "tabular-nums text-body-2-regular text-text-secondary",
				children: q("manage:reviewEvidence.selectedOfTotal", {
					count: c.size,
					total: e.length
				})
			}),
			actions: [{
				label: q("manage:shared.selectAll"),
				disabled: i,
				onPress: () => r(e.map((e) => e.id))
			}, {
				label: q("manage:reviewEvidence.clearSelection"),
				disabled: i,
				onPress: () => r([])
			}]
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			className: "review-asset-grid gap-1.5",
			children: e.map((e, n) => {
				let r = c.has(e.id);
				return /* @__PURE__ */ (0, $.jsxs)("button", {
					type: "button",
					"aria-pressed": r,
					title: e.name,
					onClick: (e) => l(n, e.shiftKey),
					className: z("relative aspect-card-cover cursor-pointer overflow-hidden rounded-surface bg-media-placeholder outline-none transition-opacity focus-visible:ring-2 focus-visible:ring-border-focus-ring", r ? "opacity-100 ring-2 ring-border-button-active ring-inset" : "opacity-50"),
					children: [
						/* @__PURE__ */ (0, $.jsx)("img", {
							src: `/poster?id=${e.id}&c=4`,
							alt: "",
							loading: "lazy",
							className: "size-full object-cover"
						}),
						/* @__PURE__ */ (0, $.jsx)("span", {
							className: "absolute top-1 right-1",
							children: /* @__PURE__ */ (0, $.jsx)(o, {
								size: "sm",
								state: {
									isSelected: r,
									isIndeterminate: !1,
									isFocusVisible: !1,
									isDisabled: i,
									isHovered: !1
								}
							})
						}),
						/* @__PURE__ */ (0, $.jsx)(t, { children: q(r ? "manage:reviewEvidence.assetSelected" : "manage:reviewEvidence.assetUnselected", { name: e.name || e.id }) })
					]
				}, e.id);
			})
		})]
	});
}
// src/react/review/review-card.tsx
var Kt = L({
	variant: "filled",
	padding: "none",
	className: "flex flex-col overflow-hidden"
}), qt = "flex min-h-6 min-w-0 items-center", Jt = 2, Yt = (e) => e === "western_identity" ? "sm:h-review-card-tall" : "sm:h-review-card";
function Xt(t) {
	let { category: n, row: i, choice: o, onChoice: c, selected: l, onSelect: u, locked: d, busy: f, problem: ne, genreTags: re, onDecide: h, handlers: g, queueView: _ = "pending" } = t, v = (0, Y.useRef)(!1), ae = et(), b = n === "metadata_fields", x = ee[n] || "", S = String(i.creator || "").trim(), C = !!x && !!S, w = Ke(n, i), T = He(n, i), E = We(n, i), D = Ve(i), se = Ge(i), O = me(n, i), k = i.comparison_assets || [], ce = i.preview_assets || [], A = oe[i.decision || ""], M = k.length > 1 ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-3",
		children: [k.slice(0, Jt).map((e) => /* @__PURE__ */ (0, $.jsx)(Ht, {
			asset: e,
			openItem: g.openItem
		}, e.id)), k.length > Jt ? /* @__PURE__ */ (0, $.jsx)("p", {
			className: "text-body-2-regular text-text-secondary",
			children: q("manage:reviewCard.moreComparison", { count: k.length - Jt })
		}) : null]
	}) : C ? /* @__PURE__ */ (0, $.jsx)(Ut, {
		kind: x,
		name: S,
		works: Number(i.video_count || i.videos || 0),
		openEntity: g.openEntity,
		avatar: fe(S, i.entity_id ? {
			id: i.entity_id,
			has_image: !!i.has_image,
			image_version: i.image_version,
			avatar_focus: i.avatar_focus
		} : null, null, x)
	}) : i.asset_id ? /* @__PURE__ */ (0, $.jsx)(Ht, {
		openItem: g.openItem,
		asset: {
			id: i.asset_id,
			name: i.asset_name,
			code: i.code,
			preview_url: i.asset_preview_url
		}
	}) : null, P = b ? /* @__PURE__ */ (0, $.jsx)(Ft, {
		row: i,
		fieldName: T,
		value: o.candidateKey,
		onChange: (e) => c({
			...o,
			candidateKey: e
		}),
		locked: d
	}) : n === "creator_tags" ? ce.length ? /* @__PURE__ */ (0, $.jsx)(Gt, {
		assets: ce,
		picked: o.assets,
		locked: d,
		onPicked: (e) => c({
			...o,
			assets: e
		})
	}) : /* @__PURE__ */ (0, $.jsx)(te, {
		size: "compact",
		icon: p,
		title: q("manage:reviewCard.noFramesTitle"),
		children: i.video_count ? q("manage:reviewCard.noFramesBody", { count: i.video_count }) : q("manage:reviewCard.noFramesBodyUncounted")
	}) : n === "fc2_similarity" ? null : n === "western_identity" ? /* @__PURE__ */ (0, $.jsx)(Wt, {
		row: i,
		openItem: g.openItem,
		openEntity: g.openEntity,
		onReveal: g.onReveal,
		revealing: g.revealing,
		note: g.revealNote
	}) : /* @__PURE__ */ (0, $.jsx)(Bt, { url: i.preview_url }), de = C ? M : T ? /* @__PURE__ */ (0, $.jsxs)("h4", {
		className: z(qt, "flex-wrap gap-2"),
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			title: T,
			className: "flex max-w-full min-w-0 overflow-hidden rounded-md",
			children: /* @__PURE__ */ (0, $.jsx)(s, {
				variant: "caption",
				color: "neutral",
				children: T
			})
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			title: E,
			className: "min-w-0 wrap-anywhere text-body-medium text-text-primary sm:truncate",
			children: E
		})]
	}) : /* @__PURE__ */ (0, $.jsx)("h4", {
		className: qt,
		children: /* @__PURE__ */ (0, $.jsx)("span", {
			title: w,
			className: "min-w-0 wrap-anywhere text-body-medium text-text-primary sm:truncate",
			children: w
		})
	}), F = at(), L = [];
	if (k.length <= 1) {
		if (C) L.push({
			id: "entity",
			label: S,
			icon: N,
			run: () => g.openEntity(x, S)
		});
		else if (i.asset_id) {
			let e = i.asset_id;
			L.push({
				id: "open",
				label: q("catalog:mediaActions.open"),
				icon: ie,
				run: () => g.openItem(e)
			});
		}
	}
	d || (L.push(Ue(l, () => u(!1, !l))), _ !== "ignored" && L.push({
		id: "approve",
		label: q("manage:reviewDecision.approve"),
		icon: qe,
		disabled: f || !O,
		run: () => h("approved")
	}), L.push(_ === "pending" ? {
		id: "later",
		label: q("manage:reviewDecision.later"),
		icon: H,
		disabled: f,
		run: () => h("skipped")
	} : {
		id: "restore",
		label: q("manage:reviewDecision.moveToPending"),
		icon: pe,
		disabled: f,
		run: () => h("restore")
	}), _ !== "ignored" && L.push({
		id: "ignore",
		label: q("manage:shared.ignore"),
		icon: ue,
		disabled: f,
		run: () => h("rejected")
	}));
	let R = {
		key: i.item_key,
		operations: L
	};
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-label": w,
		"data-review-key": i.item_key,
		"data-rectangle-key": i.item_key,
		tabIndex: -1,
		className: z(Kt, Yt(n)),
		onContextMenu: (e) => {
			e.target.closest("input, textarea, select, [contenteditable]") || F.onContextMenu(e, R);
		},
		onKeyDown: (e) => {
			e.target.closest("input, textarea, select, [contenteditable]") || F.onKeyDown(e, R);
		},
		children: [
			F.menu,
			/* @__PURE__ */ (0, $.jsxs)("header", {
				className: "flex min-w-0 shrink-0 items-center gap-2 border-b border-separator-border px-5 py-4",
				children: [
					d ? null : /* @__PURE__ */ (0, $.jsx)("span", {
						className: z(qt, "shrink-0"),
						onPointerDownCapture: (e) => {
							v.current = e.shiftKey;
						},
						onKeyDownCapture: (e) => {
							v.current = e.shiftKey;
						},
						children: /* @__PURE__ */ (0, $.jsx)(a, {
							isSelected: l,
							"aria-label": q("manage:reviewCard.selectItem", { title: w }),
							onChange: (e) => u(v.current, e)
						})
					}),
					/* @__PURE__ */ (0, $.jsx)("div", {
						className: "min-w-0 flex-1",
						children: de
					}),
					A ? /* @__PURE__ */ (0, $.jsx)(s, {
						variant: "caption",
						color: "neutral",
						children: A
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "relative mx-5 flex min-w-0 min-h-0 flex-1 flex-col",
				children: /* @__PURE__ */ (0, $.jsxs)("div", {
					ref: ae,
					className: "flex min-w-0 min-h-0 flex-1 flex-col gap-4 py-4 sm:overflow-y-auto",
					children: [
						i.source_name ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: q("manage:reviewCard.sourceSpelling", { name: i.source_name })
						}) : null,
						!C && (i.board || i.assets) ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: q("manage:reviewCard.comparisonFiles", { count: Number(i.video_count || i.assets || 0) })
						}) : null,
						!C && M ? M : null,
						b && (D || i.current_value !== void 0) ? /* @__PURE__ */ (0, $.jsxs)("div", {
							role: "region",
							"aria-label": q("manage:reviewCard.currentInfo"),
							className: "flex min-w-0 flex-col gap-1 border-b border-separator-border pb-4",
							children: [
								/* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, $.jsx)("h5", {
										"data-copy-key": "review.card.current_value",
										className: "text-caption-1-medium text-text-secondary",
										children: q("manage:reviewCard.currentValue")
									}), i.current_owner?.startsWith("user:") || i.current_owner?.startsWith("review:") ? /* @__PURE__ */ (0, $.jsx)(s, {
										variant: "caption",
										color: "neutral",
										children: q("manage:reviewCard.manuallyConfirmed")
									}) : null]
								}),
								/* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-body-2-regular text-text-primary wrap-anywhere",
									children: i.current_value === void 0 ? D : i.current_value ? /* @__PURE__ */ (0, $.jsx)(st, {
										field: i.field,
										value: i.current_value,
										reference: (i.candidates?.find((e) => e.candidate_key === o.candidateKey) || i.candidates?.[0])?.display_value
									}) : q("manage:reviewCard.noMetadata")
								}),
								i.videos === void 0 ? null : /* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-caption-1-regular text-text-secondary",
									children: q(i.asset_path ? "manage:reviewCard.matchingFiles" : "manage:reviewCard.sameCodeFiles", { count: Number(i.videos) })
								})
							]
						}) : null,
						se.length || n === "creator_tags" ? /* @__PURE__ */ (0, $.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: se.length ? se.map((e) => /* @__PURE__ */ (0, $.jsx)(s, {
								variant: "caption",
								color: "soft",
								children: J(e)
							}, e)) : /* @__PURE__ */ (0, $.jsx)("small", {
								className: "text-body-2-regular text-text-secondary",
								children: q("manage:reviewCard.noPendingTags")
							})
						}) : null,
						b ? /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-2",
							children: [/* @__PURE__ */ (0, $.jsxs)("h5", {
								className: "text-caption-1-medium text-text-secondary",
								children: [/* @__PURE__ */ (0, $.jsx)("span", {
									"data-copy-key": "review.card.candidate_sources",
									children: q("manage:reviewCard.candidateSources")
								}), ` · ${i.candidates?.length || 0}`]
							}), i.current_value || (i.candidates?.length || 0) > 1 ? /* @__PURE__ */ (0, $.jsx)("span", {
								"data-copy-key": i.current_value ? "review.card.compare_current" : "review.card.compare_sources",
								className: "text-caption-1-regular text-text-tertiary",
								children: i.current_value ? q("manage:reviewCard.comparedToCurrent") : q("manage:reviewCard.sourceDifferences")
							}) : null]
						}) : null,
						P,
						/* @__PURE__ */ (0, $.jsx)(Lt, {
							row: i,
							tags: re,
							locked: d,
							toast: g.toast
						}),
						!b && D ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary wrap-anywhere",
							children: D
						}) : null
					]
				})
			}),
			/* @__PURE__ */ (0, $.jsxs)("footer", {
				className: z(m.stack, "shrink-0"),
				children: [
					_ === "ignored" ? null : /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "ghost",
						size: "small",
						className: "me-auto",
						disabled: d,
						...I(f),
						onClick: () => h("rejected"),
						children: q("manage:shared.ignore")
					}),
					_ === "pending" ? /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "secondary",
						size: "small",
						disabled: d,
						...I(f),
						onClick: () => h("skipped"),
						children: q("manage:reviewDecision.later")
					}) : /* @__PURE__ */ (0, $.jsx)(r, {
						variant: _ === "ignored" ? "primary" : "secondary",
						size: "small",
						disabled: d,
						...I(f),
						onClick: () => h("restore"),
						children: q("manage:reviewDecision.moveToPending")
					}),
					_ === "ignored" ? null : O ? /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "primary",
						size: "small",
						disabled: d,
						...I(f),
						onClick: () => h("approved"),
						children: q("manage:reviewDecision.approve")
					}) : /* @__PURE__ */ (0, $.jsxs)(j, { children: [/* @__PURE__ */ (0, $.jsx)(e, { children: /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "primary",
						size: "small",
						"aria-disabled": !0,
						disabled: d,
						children: q("manage:reviewCard.cannotApprove")
					}) }), /* @__PURE__ */ (0, $.jsx)(le, {
						size: "md",
						children: q("manage:reviewCard.cannotApproveHint")
					})] }),
					ne ? /* @__PURE__ */ (0, $.jsx)(y, {
						tone: "error",
						className: "w-full",
						children: ne
					}) : null
				]
			})
		]
	});
}
// src/react/review/review-page.tsx
var Zt = "flex cursor-pointer items-center justify-between gap-2";
function Qt(e) {
	let t = $e("review").keys.filter(Te), [n, i] = (0, Y.useState)(() => matchMedia("(max-width:900px)").matches);
	(0, Y.useEffect)(() => {
		let e = matchMedia("(max-width:900px)"), t = () => i(e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let { route: a, openItem: o, openEntity: s, revealSource: c, toast: l, readOnly: d, readOnlyMessage: ee, writerUrl: p } = e, [m, re] = (0, Y.useState)(Te(e.category) ? e.category : u), [h, g] = (0, Y.useState)(() => ze(e.queue)), [_, v] = (0, Y.useState)("candidates"), [ie, oe] = (0, Y.useState)(""), [C, w] = (0, Y.useState)(""), [T, E] = (0, Y.useState)(1), [D, se] = (0, Y.useState)(20), [O, k] = (0, Y.useState)(/* @__PURE__ */ new Set()), A = tt(() => k(/* @__PURE__ */ new Set()));
	(0, Y.useEffect)(() => {
		O.size && xe();
	}, [O]);
	let [le, j] = (0, Y.useState)(/* @__PURE__ */ new Map()), [M, N] = (0, Y.useState)(/* @__PURE__ */ new Map()), [ue, P] = (0, Y.useState)(""), de = (0, Y.useRef)(null), [F, fe] = (0, Y.useState)(0), [pe, I] = (0, Y.useState)(""), L = (0, Y.useRef)(!0);
	(0, Y.useEffect)(() => () => {
		L.current = !1;
	}, []);
	let R = nt({
		queryKey: b,
		queryFn: ({ signal: e }) => Se(e)
	}), he = R.data || {
		sections: {},
		counts: {},
		queues: {
			later: {
				sections: {},
				counts: {}
			},
			ignored: {
				sections: {},
				counts: {}
			}
		}
	}, ge = Re(he, h), z = R.data ? Object.fromEntries(S.map((e) => [e, ae.reduce((t, n) => t + Number(Re(he, e).counts[n] || 0), 0)])) : void 0, V = ge.sections[m] || [], H = m === "metadata_fields", U = d;
	(0, Y.useEffect)(() => {
		let e = new Set(V.map((e) => e.item_key));
		k((t) => {
			let n = [...t].filter((t) => e.has(t));
			return n.length === t.size ? t : new Set(n);
		}), j((t) => {
			let n = [...t].filter(([t]) => e.has(t));
			return n.length === t.size ? t : new Map(n);
		}), N((t) => {
			let n = [...t].filter(([t]) => e.has(t));
			return n.length === t.size ? t : new Map(n);
		});
	}, [V]);
	let [Ee, De] = (0, Y.useState)(""), Ae = (0, Y.useMemo)(() => {
		let e = Ee.toLocaleLowerCase();
		return e ? V.filter((t) => Object.values(t).some((t) => typeof t == "string" && t.toLocaleLowerCase().includes(e))) : V;
	}, [V, Ee]), Me = (0, Y.useMemo)(() => H ? we(Ae, "field") : [], [Ae, H]), Ne = Me.some((e) => e.key === C) ? C : "", W = (0, Y.useMemo)(() => H ? Ce(Ae, "field", Ne) : Ae, [
		Ae,
		H,
		Ne
	]), Pe = (0, Y.useMemo)(() => Le(W, H), [W, H]), G = Pe.some(([e]) => e === _) ? _ : "candidates", Fe = (0, Y.useMemo)(() => we(W, G), [W, G]), Ie = Fe.some((e) => e.key === ie) ? ie : "", Ve = (0, Y.useMemo)(() => Ce(W, G, Ie), [
		W,
		G,
		Ie
	]), He = (0, Y.useMemo)(() => Be(Ve, T, D), [
		Ve,
		T,
		D
	]), Ue = He.rows.map((e) => e.item_key), We = new Set(Ue), Ge = Fe.map((e) => ({
		...e,
		rows: e.rows.filter((e) => We.has(e.item_key))
	})).filter((e) => e.rows.length), Ke = (0, Y.useRef)(null), qe = (0, Y.useRef)(null), Ye = rt(U ? void 0 : (e, t) => k((n) => /* @__PURE__ */ new Set([...t ? n : [], ...e])), {
		selecting: A,
		items: "[data-review-key]",
		start: ".review-grid"
	});
	(0, Y.useLayoutEffect)(() => {
		let e = qe.current;
		if (!e || e.card.isConnected || (qe.current = null, document.activeElement !== document.body)) return;
		let t = [...Ke.current?.querySelectorAll("[data-review-key]") ?? []];
		(e.following.map((e) => t.find((t) => t.dataset.reviewKey === e)).find(Boolean) ?? t[0] ?? Ke.current)?.focus();
	});
	let K = (e) => le.get(e.item_key) || be(e), J = (0, Y.useMemo)(() => V.filter((e) => O.has(e.item_key)), [V, O]), et = (e) => {
		let t = new Set(e);
		k((e) => new Set([...e].filter((e) => !t.has(e)))), j((e) => new Map([...e].filter(([e]) => !t.has(e)))), N((e) => new Map([...e].filter(([e]) => !t.has(e))));
	}, it = (e, t) => N((n) => new Map(n).set(e, t)), at = () => {
		qe.current = null, v("candidates"), oe(""), w(""), E(1), k(/* @__PURE__ */ new Set()), j(/* @__PURE__ */ new Map()), N(/* @__PURE__ */ new Map()), P(""), de.current = null;
	}, st = (e) => {
		re(e), at(), a({
			category: e === "metadata_fields" ? "" : e,
			queue: h === "pending" ? "" : h
		});
	}, ct = (e) => {
		g(e), at(), a({
			category: m === "metadata_fields" ? "" : m,
			queue: e === "pending" ? "" : e
		});
	}, X = Qe({
		mutationFn: ({ row: e, status: t, category: n }) => Ze(ve(n, _e(n, e), t, K(e))),
		onSuccess: (e, { row: t, status: n, category: r }) => {
			if (!e.ok) {
				it(t.item_key, e.error || q("manage:reviewPage.decisionRejected"));
				return;
			}
			let i = document.activeElement?.closest("[data-review-key]");
			if (i?.dataset.reviewKey === t.item_key && Ke.current?.contains(i)) {
				let e = [...Ke.current.querySelectorAll("[data-review-key]")], t = e.indexOf(i), n = [...e.slice(t + 1), ...e.slice(0, t).reverse()].map((e) => e.dataset.reviewKey);
				qe.current = {
					card: i,
					following: n
				};
			}
			Xe(r, [t.item_key], n), et([t.item_key]), l(ye(n));
		},
		onError: (e, { row: t }) => it(t.item_key, B(e))
	}), lt = Qe({
		mutationFn: async ({ status: e, category: t, rows: n }) => {
			let r = [], i = [];
			for (let [a, o] of n.entries()) {
				if (!L.current) break;
				P(q("manage:reviewPage.processingProgress", {
					current: a,
					total: n.length
				}));
				try {
					let n = await Ze(ve(t, _e(t, o), e, K(o)));
					if (!n.ok) throw Error(n.error || q("manage:reviewPage.itemNotAccepted"));
					r.push(o.item_key);
				} catch (e) {
					i.push([o.item_key, B(e)]);
				}
			}
			return {
				status: e,
				category: t,
				done: r,
				failures: i
			};
		},
		onSuccess: ({ status: e, category: t, done: n, failures: r }) => {
			Xe(t, n, e), et(n), r.forEach(([e, t]) => it(e, t)), P("");
		},
		onError: (e) => {
			P(B(e));
		}
	}), Z = {
		receipt: l,
		failure: (e) => P(B(e))
	}, ut = {
		ignored: "rejected",
		later: "skipped"
	}, dt = (e, t) => {
		let n = {
			done: [],
			failures: []
		};
		return {
			key: e,
			label: t,
			reversal: e === "approved" ? "irreversible" : "undo",
			danger: !1,
			confirm: (n) => {
				if (e === "approved" && H && n.some((e) => !K(e).candidateKey)) throw Error(q("manage:reviewPage.chooseSourceFirst"));
				return P(""), {
					title: t,
					body: q(`manage:reviewPage.confirm.${e}`, { count: n.length })
				};
			},
			run: async (t) => {
				n = await lt.mutateAsync({
					status: e,
					category: m,
					rows: [...t]
				});
				let { done: r } = n;
				if (e === "approved") return;
				let i = m, a = t.filter((e) => r.includes(e.item_key)), o = e === "restore" ? ut[h] : "restore";
				return async () => {
					for (let e of a) await Ze(ve(i, _e(i, e), o, K(e)));
					await je.invalidateQueries({ queryKey: b });
				};
			},
			receipt: () => q({
				approved: "manage:reviewPage.approvedCount",
				rejected: "manage:reviewPage.ignoredCount",
				skipped: "manage:reviewPage.laterCount",
				restore: "manage:reviewPage.pendingCount"
			}[e], { count: n.done.length }) + (n.failures.length ? q("manage:reviewPage.notCompletedSuffix", { count: n.failures.length }) : "")
		};
	}, ft = J.every((e) => me(m, e)), pt = [
		...h === "ignored" ? [] : [dt("rejected", q("manage:reviewToolbar.ignoreSelected"))],
		h === "pending" ? dt("skipped", q("manage:reviewToolbar.laterSelected")) : dt("restore", q("manage:reviewToolbar.restoreSelected")),
		...h === "ignored" ? [] : [dt("approved", q("manage:reviewToolbar.approveSelected"))]
	].map((e) => ({
		action: e,
		items: J,
		host: Z,
		variant: e.key === "approved" || h === "ignored" && e.key === "restore" ? "primary" : void 0,
		disabled: lt.isPending || X.isPending || e.key === "approved" && !ft
	})), mt = (e) => {
		j((t) => {
			let n = new Map(t);
			for (let t of J) {
				let r = t.candidates?.find((t) => t.source === e);
				r && n.set(t.item_key, {
					...K(t),
					candidateKey: r.candidate_key
				});
			}
			return n;
		}), P(q("manage:reviewPage.sourceChosen", { source: e }));
	}, Q = async (e) => {
		if (F) return;
		fe(e), I("");
		let t = await c(e);
		L.current && (fe(0), I(t));
	}, ht = ke(he.mirror, ee), gt = he.genre_tags || [], _t = {
		openItem: o,
		openEntity: s,
		onReveal: Q,
		revealing: F,
		revealNote: pe,
		toast: l
	};
	return /* @__PURE__ */ (0, $.jsx)(ot, { children: /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-5 pb-10",
		children: [
			U ? /* @__PURE__ */ (0, $.jsx)(y, {
				tone: "warning",
				title: q("manage:reviewPage.readOnly"),
				extra: p ? /* @__PURE__ */ (0, $.jsx)("p", {
					className: "text-body-2-regular",
					children: /* @__PURE__ */ (0, $.jsx)(ne, {
						href: p,
						children: q("manage:reviewPage.goToPrimary")
					})
				}) : void 0,
				children: ht
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(jt, { tags: gt }),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-5 review-split:flex-row review-split:items-start review-split:gap-6",
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					"data-section-nav": !0,
					className: "w-full min-w-0 review-split:sticky review-split:top-topbar review-split:w-review-tabs review-split:shrink-0",
					children: [/* @__PURE__ */ (0, $.jsx)("h2", {
						id: "reviewcategories",
						"data-copy-key": "manage.reviewPage.categories",
						children: q("manage:reviewPage.categories")
					}), /* @__PURE__ */ (0, $.jsx)(ce, {
						group: "review",
						label: q("manage:reviewPage.categories"),
						value: m,
						onChange: st,
						orientation: n ? "horizontal" : "vertical",
						panelPrefix: "review",
						sectionItems: !0,
						className: "",
						itemClassName: Zt,
						disabled: X.isPending || lt.isPending,
						tabs: ae.map((e) => {
							let t = Number(ge.counts[e] || 0);
							return {
								value: e,
								label: x[e],
								badge: t ? /* @__PURE__ */ (0, $.jsx)("span", {
									className: "tabular-nums text-caption-1-medium text-text-secondary",
									children: t.toLocaleString()
								}) : null
							};
						})
					})]
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					ref: Ke,
					role: "tabpanel",
					id: `review-panel-${m}`,
					"aria-labelledby": `review-tab-${m}`,
					tabIndex: -1,
					className: "flex min-w-0 flex-1 flex-col gap-5",
					children: [
						/* @__PURE__ */ (0, $.jsx)(Tt, {
							search: Ee,
							onSearch: (e) => {
								De(e), oe(""), E(1);
							},
							queueView: h,
							queueCounts: z,
							onQueueChange: ct,
							locked: U,
							fields: Me,
							fieldFilter: Ne,
							onFieldFilter: (e) => {
								w(e), oe(""), E(1);
							},
							groupOptions: Pe,
							groupBy: G,
							onGroupBy: (e) => {
								v(e), oe(""), E(1);
							},
							groups: Fe,
							filter: Ie,
							onFilter: (e) => {
								oe(e), E(1);
							},
							pageKeys: Ue,
							allKeys: Ve.map((e) => e.item_key),
							selected: O,
							onSelected: k,
							selectedRows: J,
							metadata: H,
							busy: lt.isPending || X.isPending,
							feedback: ue,
							onUnifySource: mt,
							actions: pt
						}),
						He.rows.length ? /* @__PURE__ */ (0, $.jsx)("div", {
							"data-rectangle-gutter": "",
							...Ye,
							className: "flex flex-col gap-5",
							children: Ge.map((e) => /* @__PURE__ */ (0, $.jsxs)("section", {
								"data-rectangle-gap": "",
								className: "flex flex-col gap-3",
								children: [Ge.length > 1 || G !== "candidates" ? /* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [/* @__PURE__ */ (0, $.jsx)("h3", {
										className: "text-body-medium text-text-primary",
										children: `${e.title} · ${e.rows.length}`
									}), U ? null : /* @__PURE__ */ (0, $.jsx)(r, {
										variant: "ghost",
										size: "small",
										onClick: () => {
											let t = e.rows.map((e) => e.item_key), n = t.every((e) => O.has(e)), r = new Set(O);
											for (let e of t) n ? r.delete(e) : r.add(e);
											k(r);
										},
										children: e.rows.every((e) => O.has(e.item_key)) ? q("manage:reviewPage.clearGroup") : q("manage:reviewPage.selectGroup")
									})]
								}) : null, /* @__PURE__ */ (0, $.jsx)("div", {
									className: "review-grid gap-5",
									children: e.rows.map((e) => /* @__PURE__ */ (0, $.jsx)(Xt, {
										category: m,
										row: e,
										queueView: h,
										choice: K(e),
										onChoice: (t) => j((n) => new Map(n).set(e.item_key, t)),
										selected: O.has(e.item_key),
										onSelect: (t, n) => k((r) => {
											let i = new Set(r);
											return de.current = Je(i, Ue, de.current, e.item_key, t, n), i;
										}),
										locked: U,
										busy: lt.isPending || X.isPending && X.variables?.row.item_key === e.item_key,
										problem: M.get(e.item_key) || "",
										genreTags: gt,
										onDecide: (t) => {
											X.isPending || lt.isPending || (N((t) => new Map([...t].filter(([t]) => t !== e.item_key))), X.mutate({
												row: e,
												status: t,
												category: m
											}));
										},
										handlers: _t
									}, e.item_key))
								})]
							}, e.key))
						}) : R.isError && !R.data ? /* @__PURE__ */ (0, $.jsx)(y, {
							tone: "error",
							title: q("manage:reviewPage.queueLoadFailed"),
							action: /* @__PURE__ */ (0, $.jsx)(r, {
								variant: "secondary",
								size: "small",
								disabled: R.isFetching,
								onClick: () => void R.refetch(),
								children: q("manage:shared.retryNow")
							}),
							children: B(R.error)
						}) : /* @__PURE__ */ (0, $.jsx)(te, {
							icon: Oe,
							title: q({
								pending: "manage:reviewPage.emptyPending",
								later: "manage:reviewPage.emptyLater",
								ignored: "manage:reviewPage.emptyIgnored"
							}[h]),
							actions: ae.some((e) => e !== m && Number(ge.counts[e] || 0) > 0) ? /* @__PURE__ */ (0, $.jsx)(r, {
								size: "small",
								onClick: () => {
									let e = t.find((e) => e !== m && Number(ge.counts[e] || 0) > 0);
									e && st(e);
								},
								children: q("manage:reviewPage.viewOtherCategories")
							}) : void 0,
							children: q(h === "pending" ? "manage:reviewPage.switchCategoryHint" : h === "later" ? "manage:reviewPage.laterKeptHint" : "manage:reviewPage.ignoredKeptHint")
						}),
						Ve.length ? /* @__PURE__ */ (0, $.jsx)(f, {
							label: q("manage:reviewPage.footerLabel"),
							total: Ve.length,
							pagination: {
								pageIndex: He.page - 1,
								pageSize: D
							},
							onChange: (e) => {
								E(e.pageIndex + 1), se(e.pageSize);
							}
						}) : null,
						H && h === "pending" ? /* @__PURE__ */ (0, $.jsx)(wt, {
							locked: U,
							openItem: o,
							toast: l
						}) : null
					]
				})]
			})
		]
	}) });
}
export { Qt as ReviewPage };

//# debugId=90ea75a2-e5c3-41df-93a2-c8e9b668eda3