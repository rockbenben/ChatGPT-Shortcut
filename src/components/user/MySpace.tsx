import React, { useContext, useState, useEffect, useCallback, useMemo, useRef } from "react";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Translate from "@docusaurus/Translate";
import { Button, Row, Col } from "antd";
import { useAppFeedback } from "@site/src/contexts/AppFeedbackContext";
import { SearchOutlined, EditOutlined, AppstoreOutlined, HeartOutlined, WarningOutlined, TagOutlined, CloseOutlined } from "@ant-design/icons";
import { EmptyState } from "@site/src/components/EmptyState";
import PromptCard from "@site/src/components/PromptCard";
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from "@dnd-kit/core";
import { arrayMove, SortableContext, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import isEqual from "lodash/isEqual";
import { getWeight } from "@site/src/utils/formatters";

import { beginSpaceEdit } from "@site/src/utils/spaceActivity";
import { SUPPORTED_LANGUAGES } from "@site/src/api/homepage";
import { getAuthToken } from "@site/src/api/token";
import { saveSpaceEdit, SpaceConflict } from "./myspace/spaceSaves";
import { AuthContext } from "../AuthContext";
import { useViewMode } from "@site/src/contexts/ViewModeContext";
import { useFavorite } from "@site/src/hooks/useFavorite";
import { useUserPrompt } from "@site/src/hooks/useUserPrompt";
import PromptFormModal from "./modal/PromptFormModal";
import { PromptCardSkeleton } from "@site/src/components/PromptCardSkeleton";

import FilterBar from "./myspace/FilterBar";
import TagManagerModal from "./myspace/TagManagerModal";
import SpaceItemRow from "./myspace/SpaceItemRow";
import { useSpaceItems } from "./myspace/useSpaceItems";
import { useTagAssignment } from "./myspace/useTagAssignment";
import { useFallbackSearch } from "./myspace/useFallbackSearch";
import type { CommunityPrompt } from "@site/src/utils/snapshotPrime";
import type { OpenPrompt } from "@site/src/components/PromptCard/types";
import type { CustomTag, FilterType, MySpaceStats, FavoriteData } from "./myspace/types";

interface MySpaceProps {
  stats: React.ReactNode;
  searchQuery: string;
  onOpenModal?: OpenPrompt;
  onDataLoaded?: (data: MySpaceStats) => void;
}

const MySpace: React.FC<MySpaceProps> = ({ onOpenModal, onDataLoaded, stats, searchQuery }) => {
  const { i18n } = useDocusaurusContext();
  const currentLanguage = i18n.currentLocale;
  const { userAuth, getUserAuth, syncMySpaceState, refreshUserAuth, authLoading } = useContext(AuthContext);
  const session = useMemo(() => ({ getUserAuth, syncMySpaceState, refreshUserAuth }), [getUserAuth, syncMySpaceState, refreshUserAuth]);
  const { message: messageApi } = useAppFeedback();
  const { setViewMode } = useViewMode();

  const { removeFavorite, confirmRemoveFavorite, toggleFavorite } = useFavorite();
  const { addPrompt: addUserPrompt, updatePrompt: updateUserPrompt, confirmRemovePrompt, loading: promptMutationLoading } = useUserPrompt();

  const [filter, setFilter] = useState<FilterType>("all");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [tagManagerOpen, setTagManagerOpen] = useState(false);

  // 编辑提示词弹窗
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState<CommunityPrompt | null>(null);

  // 数据加载 + 模块级缓存（跨挂载即时显示）
  const customTags = userAuth?.data?.customTags ?? [];
  const { spaceItems, setSpaceItems, dataProcessing, fetchFailed, retry } = useSpaceItems({ userAuth, currentLanguage, onDataLoaded, messageApi });

  // 删掉正在筛选的标签时同步清理 selectedTags，避免列表锁死在空筛选态
  useEffect(() => {
    const validIds = new Set(customTags.map((t) => t.id));
    setSelectedTags((prev) => {
      const next = prev.filter((id) => validIds.has(id));
      return next.length === prev.length ? prev : next;
    });
  }, [customTags]);

  // 标签分配编辑会话（dropdown 关闭即提交）
  const { openTagDropdownItemId, setOpenTagDropdownItemId, dropdownEditRef, saveTagAssignment, handleToggleTag } = useTagAssignment({
    spaceItems,
    setSpaceItems,
    session,
    messageApi,
  });

  useEffect(() => {
    if (tagManagerOpen || openTagDropdownItemId) return beginSpaceEdit();
  }, [tagManagerOpen, openTagDropdownItemId]);

  // 配置拖拽传感器
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  // 筛选后的项目
  const filteredItems = useMemo(() => {
    let items = spaceItems;

    // 类型筛选
    if (filter !== "all") {
      items = items.filter((item) => item.type === filter);
    }

    // 标签筛选
    if (selectedTags.length > 0) {
      items = items.filter((item) => item.customTags?.some((t) => selectedTags.includes(t)));
    }

    // 搜索筛选
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const langKeys = SUPPORTED_LANGUAGES;

      items = items.filter((item) => {
        const data = item.data;
        // 搜索顶层字段
        if (
          data?.title?.toLowerCase().includes(query) ||
          data?.description?.toLowerCase().includes(query) ||
          data?.remark?.toLowerCase().includes(query) ||
          data?.notes?.toLowerCase().includes(query)
        ) {
          return true;
        }
        // 搜索嵌套语言字段（DataCard）
        for (const lang of langKeys) {
          const langData = data?.[lang];
          if (langData?.title?.toLowerCase().includes(query) || langData?.description?.toLowerCase().includes(query) || langData?.prompt?.toLowerCase().includes(query) || langData?.remark?.toLowerCase().includes(query)) {
            return true;
          }
        }
        return false;
      });
    }

    return items;
  }, [spaceItems, filter, selectedTags, searchQuery]);

  // 降级搜索：本地无结果时推荐精选/社区提示词
  const filterCount = selectedTags.length + Number(filter !== "all");
  const showFilterReset = selectedTags.length > 0 || (filter !== "all" && !!searchQuery);
  const { fallbackCards, fallbackSource, isFallbackLoading, fallbackFailed, retryFallback } = useFallbackSearch({
    filteredCount: filteredItems.length,
    searchQuery: filterCount || authLoading || dataProcessing || fetchFailed ? "" : searchQuery,
    currentLanguage,
  });

  const savingOrder = useRef(false);
  const conflictMessage = <Translate id="message.spaceConflict">其他设备已修改数据，已载入最新内容，请重新操作。</Translate>;

  // 拖拽结束
  const handleDragEnd = useCallback(
    async (event: DragEndEvent) => {
      const { active, over } = event;

      if (savingOrder.current || !over || active.id === over.id) {
        return;
      }

      // 用组合 ID 在完整列表定位，筛选时也保留隐藏的条目。
      const oldIndex = spaceItems.findIndex((item) => item.id === active.id);
      const newIndex = spaceItems.findIndex((item) => item.id === over.id);
      if (oldIndex < 0 || newIndex < 0) return;
      const token = getAuthToken();
      if (!token || !getUserAuth()?.data) return;
      const newSpaceItems = arrayMove(spaceItems, oldIndex, newIndex);

      // 乐观更新前快照旧顺序：保存失败时回滚，避免「保存失败」toast 与界面（卡片停在新位）自相矛盾。
      // 与本仓其余乐观路径（useFavorite / 投票）一致。
      const previousSpaceItems = spaceItems;
      const previousAuth = getUserAuth();
      savingOrder.current = true;
      setSpaceItems(newSpaceItems);

      // 自动保存顺序 - 保存完整列表的顺序
      try {
        const newOrder = newSpaceItems.map((item) => ({
          id: item.sourceId, // 使用 sourceId（数字）而非组合ID
          type: item.type,
          source: item.source,
        }));
        await saveSpaceEdit({ kind: "order", before: spaceItems.map((item) => item.id), after: newOrder }, session);
        if (getAuthToken() !== token) return;
        messageApi.success(<Translate id="message.orderSaved">排序已保存</Translate>);
      } catch (error) {
        console.error("Failed to save order:", error);
        // 回滚乐观更新：保存失败 → 卡片回到拖动前的位置，与 toast 一致
        if (getAuthToken() !== token) return;
        if (getUserAuth() === previousAuth) setSpaceItems(previousSpaceItems);
        messageApi.error(error instanceof SpaceConflict ? conflictMessage : <Translate id="message.orderSaveFailed">排序保存失败，请重试</Translate>);
      } finally {
        savingOrder.current = false;
      }
    },
    [spaceItems, setSpaceItems, messageApi, getUserAuth, session],
  );

  // 编辑提示词
  const handleEditPrompt = useCallback((prompt: CommunityPrompt) => {
    setEditingPrompt(prompt);
    setEditModalOpen(true);
  }, []);

  const handleUpdatePrompt = useCallback(
    async (values: Pick<CommunityPrompt, "title" | "description" | "remark" | "notes" | "share">) => {
      if (!editingPrompt) return;
      const success = await updateUserPrompt(editingPrompt.id, values);
      if (success) {
        setEditModalOpen(false);
        setEditingPrompt(null);
      }
    },
    [editingPrompt, updateUserPrompt],
  );

  // 保存标签管理（返回是否成功，供 TagManagerModal 决定是否关闭弹窗）
  const handleManageTagsSave = async (before: CustomTag[], tags: CustomTag[]): Promise<boolean> => {
    const token = getAuthToken();
    const sameOwner = () => token && token === getAuthToken() && getUserAuth()?.data?.id === userAuth?.data?.id;
    try {
      if (!sameOwner()) return false;
      await saveTagAssignment();
      if (!sameOwner()) return false;
      if (!isEqual(tags, before)) await saveSpaceEdit({ kind: "definitions", before, after: tags }, session);
      if (!sameOwner()) return false;

      messageApi.success(<Translate id="message.tagsUpdated">标签已更新</Translate>);
      return true;
    } catch (error) {
      console.error("Failed to update tags:", error);
      messageApi.error(error instanceof SpaceConflict ? conflictMessage : <Translate id="message.tagsUpdateFailed">标签更新失败，请稍后重试</Translate>);
      return false;
    }
  };

  // 转换不可用的收藏提示词为私有提示词
  const handleConvertToPrivate = useCallback(
    async (data: FavoriteData) => {
      try {
        const currentLanguage = i18n.currentLocale;
        const itemData = data[currentLanguage] || data["zh-Hans"] || data["en"];
        const isDataCard = !!(itemData && itemData.title);

        const convertNote = `从社区提示词转换（原ID: ${data.id}）`;
        const originalNotes = isDataCard ? undefined : data.notes?.trim();

        const promptData = {
          title: isDataCard ? itemData.title : data.title,
          description: isDataCard ? itemData.prompt : data.description,
          remark: isDataCard ? itemData.remark : data.remark,
          notes: originalNotes ? `${originalNotes}\n\n${convertNote}` : convertNote,
          share: false,
        };

        const success = await addUserPrompt(promptData);
        if (success) {
          messageApi.success(<Translate id="message.convertToPrivate.success">已保存为私密提示词</Translate>);
          // 用户点击“转为私有”按钮（FavoriteCard 失效横幅）即已表达意图，
          // 直接移除收藏；此处若用 confirmRemoveFavorite 会在转换成功后再弹一次确认框。
          // removeFavorite 自己吞错并提示，所以必须看返回值：移除失败时该条收藏仍在列表里，
          // 用户再点一次「转为私有」就会创建第二份一模一样的私有提示词，且无从分辨。
          const removed = await removeFavorite(data.id, !isDataCard);
          if (!removed) {
            messageApi.warning(<Translate id="message.convertToPrivate.favoriteKept">已保存私密副本，请手动移除原收藏</Translate>);
          }
        }
      } catch (error) {
        console.error("Failed to convert prompt:", error);
        messageApi.error(<Translate id="message.convertToPrivate.error">转换失败，请稍后重试</Translate>);
      }
    },
    [addUserPrompt, removeFavorite, messageApi, i18n],
  );

  // 移除收藏
  const handleRemoveFavorite = useCallback(
    (id: number, isComm?: boolean) => {
      confirmRemoveFavorite(id, isComm);
    },
    [confirmRemoveFavorite],
  );

  // 其他标签页改变收藏时列表可能切换到骨架屏，编辑器必须保持挂载。
  const tagManager = tagManagerOpen && userAuth?.data && (
    <TagManagerModal key={userAuth.data.id} onClose={() => setTagManagerOpen(false)} tags={customTags} onSave={handleManageTagsSave} />
  );
  if (authLoading || dataProcessing || !userAuth?.data) {
    return <>{tagManager}<PromptCardSkeleton count={6} /></>;
  }

  return (
    <>
      {tagManager}
      <FilterBar
        filter={filter}
        setFilter={setFilter}
        customTags={customTags}
        selectedTags={selectedTags}
        setSelectedTags={setSelectedTags}
        onManageTags={() => setTagManagerOpen(true)}
      />
      {stats}

      {
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <Row data-search-results="" gutter={[16, 16]}>
            {filteredItems.length === 0 ? (
              <>
                {fetchFailed && spaceItems.length === 0 ? (
                  // 加载失败 ≠ 用户什么都没存：分开渲染，别让「暂无内容」顶替失败。
                  // 但屏幕上已有内容时失败标记不该接管：那种情况是「后台刷新失败」，
                  // 用户此刻在做的筛选没匹配到（或只匹配到推荐位）是事实，
                  // 显示「加载数据失败」会把一次正常的空筛选说成故障。
                  <Col xs={24}>
                    <EmptyState
                      compact
                      icon={<WarningOutlined />}
                      title={<Translate id="message.loadFailed">加载失败</Translate>}
                      action={
                        <Button type="primary" onClick={retry}>
                          <Translate id="action.retry">重试</Translate>
                        </Button>
                      }
                    />
                  </Col>
                ) : showFilterReset ? (
                  <Col xs={24}>
                    <EmptyState
                      compact
                      icon={<TagOutlined />}
                      title={<Translate id="filter.noMatch">当前筛选条件下没有匹配项</Translate>}
                      action={
                        <Button icon={<CloseOutlined aria-hidden />} onClick={() => {
                          setSelectedTags([]);
                          setFilter("all");
                        }}>
                          <Translate id="action.clearFilters" values={{ count: filterCount }}>
                            {"清除筛选 ({count})"}
                          </Translate>
                        </Button>
                      }
                    />
                  </Col>
                ) : fallbackFailed ? (
                  <Col xs={24}>
                    <EmptyState
                      compact
                      icon={<WarningOutlined />}
                      title={<Translate id="myspace.fallbackFailed">收藏中没有匹配项，推荐提示词加载失败</Translate>}
                      action={
                        <Button type="primary" loading={isFallbackLoading} onClick={retryFallback}>
                          <Translate id="action.retry">重试</Translate>
                        </Button>
                      }
                    />
                  </Col>
                ) : fallbackCards.length > 0 ? (
                  <>
                    <Col xs={24}>
                      <EmptyState compact icon={<SearchOutlined />} title={<Translate id="myspace.fallbackHint">收藏中未找到，试试这些提示词</Translate>} />
                    </Col>
                    <Col xs={24}>
                      <strong>
                        {fallbackSource === "community" ? (
                          <Translate id="link.communityPrompts">社区提示词</Translate>
                        ) : (
                          <Translate id="nav.explore">提示词库</Translate>
                        )}
                      </strong>
                    </Col>
                    {fallbackCards.map((card) => {
                      if (fallbackSource === "community") {
                        const isFav = userAuth?.data?.favorites?.commLoves?.includes(card.id);
                        return (
                          <Col key={card.id} xs={24} sm={12} md={8} lg={6} xl={6}>
                            <PromptCard
                              type="community"
                              data={card}
                              isFavorite={isFav}
                              isLoggedIn={true}
                              onToggleFavorite={toggleFavorite}
                              onOpenModal={onOpenModal}
                            />
                          </Col>
                        );
                      }
                      return (
                        <Col key={card.id} xs={24} sm={12} md={8} lg={6} xl={6}>
                          <PromptCard type="data" data={card} copyCount={getWeight(card)} isLoggedIn={true} isFavorite={userAuth?.data?.favorites?.loves?.includes(card.id)} onToggleFavorite={toggleFavorite} onOpenModal={onOpenModal} />
                        </Col>
                      );
                    })}
                  </>
                ) : isFallbackLoading ? (
                  <Col xs={24}>
                    <PromptCardSkeleton count={4} />
                  </Col>
                ) : (
                  <Col xs={24}>
                    {searchQuery ? (
                      <EmptyState icon={<SearchOutlined />} title={<Translate id="showcase.usersList.noResult">未找到相关提示词，试试其他关键词</Translate>} />
                    ) : filter === "prompt" ? (
                      <EmptyState icon={<EditOutlined />} title={<Translate id="message.noPrompts">还没有创建提示词</Translate>} />
                    ) : filter === "all" ? (
                      <EmptyState
                        icon={<AppstoreOutlined />}
                        title={<Translate id="message.noSpaceItems">还没有提示词或收藏</Translate>}
                        action={
                          <Button onClick={() => setViewMode("explore")}>
                            <Translate id="nav.explore">提示词库</Translate>
                          </Button>
                        }
                      />
                    ) : (
                      <EmptyState
                        icon={<HeartOutlined />}
                        title={<Translate id="message.noFavorites">还没有收藏</Translate>}
                        action={
                          <Button onClick={() => setViewMode("explore")}>
                            <Translate id="nav.explore">提示词库</Translate>
                          </Button>
                        }
                      />
                    )}
                  </Col>
                )}
              </>
            ) : (
              <SortableContext items={filteredItems.map((item) => item.id)}>
                {filteredItems.map((item) => (
                  <SpaceItemRow
                    key={item.id}
                    item={item}
                    customTags={customTags}
                    isTagDropdownOpen={openTagDropdownItemId === item.id}
                    onToggleTag={handleToggleTag}
                    setOpenTagDropdownItemId={setOpenTagDropdownItemId}
                    setTagManagerOpen={setTagManagerOpen}
                    saveTagAssignment={saveTagAssignment}
                    dropdownEditRef={dropdownEditRef}
                    handleDeletePrompt={confirmRemovePrompt}
                    handleEditPrompt={handleEditPrompt}
                    handleRemoveFavorite={handleRemoveFavorite}
                    handleConvertToPrivate={handleConvertToPrivate}
                    onOpenModal={onOpenModal}
                  />
                ))}
              </SortableContext>
            )}
          </Row>
        </DndContext>
      }

      <PromptFormModal
        open={editModalOpen}
        mode="edit"
        loading={promptMutationLoading}
        initialValues={editingPrompt}
        onSubmit={handleUpdatePrompt}
        onClose={() => {
          if (!promptMutationLoading) setEditModalOpen(false);
        }}
      />
    </>
  );
};

function areEqual(prevProps: MySpaceProps, nextProps: MySpaceProps) {
  return isEqual(prevProps, nextProps);
}

export default React.memo(MySpace, areEqual);
