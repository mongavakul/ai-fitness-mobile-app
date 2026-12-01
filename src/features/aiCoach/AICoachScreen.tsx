import React, { useEffect, useRef, useState } from 'react';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Bot,
  Play,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react-native';
import { Badge } from '../../components/common/Badge';
import { ScreenContainer } from '../../components/common/ScreenContainer';
import { AI_CONTEXTUAL_CARDS, SUGGESTED_COACH_PROMPTS } from '../../mockData/conversations';
import { AICoachStackParamList, MainTabParamList } from '../../navigation/types';
import { useFitnessStore } from '../../store/fitnessStore';
import { BRAND } from '../../theme/colors';
import { useTheme } from '../../theme/theme';
import { AICoachMessage } from '../../types/social';

type Props = CompositeScreenProps<
  NativeStackScreenProps<AICoachStackParamList, 'AICoachMain'>,
  BottomTabScreenProps<MainTabParamList>
>;

export const AICoachScreen: React.FC<Props> = ({ navigation, route }) => {
  const { colors, typography, radius } = useTheme();
  const aiMessages = useFitnessStore(s => s.aiMessages);
  const isAITyping = useFitnessStore(s => s.isAITyping);
  const sendCoachMessage = useFitnessStore(s => s.sendCoachMessage);
  const clearCoachHistory = useFitnessStore(s => s.clearCoachHistory);

  const [input, setInput] = useState('');
  const listRef = useRef<FlatList<AICoachMessage>>(null);

  useEffect(() => {
    if (route.params?.initialPrompt) {
      sendCoachMessage(route.params.initialPrompt);
    }
  }, [route.params?.initialPrompt, sendCoachMessage]);

  useEffect(() => {
    const timer = setTimeout(() => {
      listRef.current?.scrollToEnd({ animated: true });
    }, 120);
    return () => clearTimeout(timer);
  }, [aiMessages.length, isAITyping]);

  const handleSend = (textToSend?: string) => {
    const target = (textToSend ?? input).trim();
    if (!target || isAITyping) {
      return;
    }
    if (!textToSend) {
      setInput('');
    }
    sendCoachMessage(target);
  };

  const handleInsightCardPress = (cardType: string, targetScreen?: string) => {
    if (targetScreen === 'Training') {
      navigation.navigate('TrainTab', { screen: 'TrainingDashboard' });
      return;
    }
    if (targetScreen === 'Nutrition') {
      navigation.navigate('HomeTab', { screen: 'NutritionDashboard' });
      return;
    }
    if (cardType === 'recovery') {
      handleSend('I am feeling tired.');
    } else {
      handleSend('What should I train today?');
    }
  };

  return (
    <ScreenContainer scrollable={false} keyboardAvoiding>
      {/* Top Header */}
      <View style={[styles.header, { borderBottomColor: colors.borderSubtle }]}>
        <View style={styles.headerLeft}>
          <View style={[styles.coachIcon, { backgroundColor: colors.primaryMuted }]}>
            <Bot size={20} color={colors.primary} />
          </View>
          <View>
            <Text style={[typography.h3, { color: colors.textPrimary }]}>
              VITALFIT AI Coach
            </Text>
            <Text style={[styles.disclaimer, { color: colors.textMuted }]}>
              {BRAND.aiDisclaimer}
            </Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={clearCoachHistory}
          style={[styles.resetBtn, { backgroundColor: colors.surface }]}>
          <RotateCcw size={16} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Contextual Insight Cards Strip */}
      <View style={styles.cardsStripWrap}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.cardsStrip}>
          {AI_CONTEXTUAL_CARDS.map(card => (
            <TouchableOpacity
              key={card.id}
              activeOpacity={0.84}
              onPress={() => handleInsightCardPress(card.type, card.targetScreen)}
              style={[
                styles.insightCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.borderSubtle,
                  borderRadius: radius.md,
                },
              ]}>
              <View style={styles.cardTop}>
                <Badge
                  label={card.metric}
                  tone={card.type === 'recommendation' ? 'primary' : 'ai'}
                />
                <Sparkles size={13} color={colors.accentAI} />
              </View>
              <Text style={[typography.bodySemibold, { color: colors.textPrimary, marginTop: 8 }]}>
                {card.title}
              </Text>
              <Text
                numberOfLines={2}
                style={[styles.cardSummary, { color: colors.textSecondary }]}>
                {card.summary}
              </Text>
              <Text style={[styles.cardAction, { color: colors.primary }]}>
                {card.actionLabel} →
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Messages Feed */}
      <FlatList
        ref={listRef}
        data={aiMessages}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const isUser = item.sender === 'user';
          return (
            <View
              style={[
                styles.bubbleWrap,
                isUser ? styles.bubbleWrapUser : styles.bubbleWrapAI,
              ]}>
              <View
                style={[
                  styles.bubble,
                  {
                    backgroundColor: isUser ? colors.primary : colors.surface,
                    borderColor: isUser ? colors.primary : colors.borderSubtle,
                    borderRadius: radius.lg,
                  },
                ]}>
                <Text
                  style={[
                    styles.bubbleText,
                    { color: isUser ? colors.primaryText : colors.textPrimary },
                  ]}>
                  {item.text.replace(/\*\*/g, '')}
                </Text>

                {!isUser && item.recommendedWorkoutId ? (
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('TrainTab', {
                        screen: 'WorkoutPlanDetail',
                        params: { workoutId: item.recommendedWorkoutId! },
                      })
                    }
                    style={[
                      styles.workoutChip,
                      { backgroundColor: colors.primaryMuted },
                    ]}>
                    <Play size={13} color={colors.primary} />
                    <Text style={[styles.workoutChipText, { color: colors.primary }]}>
                      Open Recommended Workout
                    </Text>
                  </TouchableOpacity>
                ) : null}

                <Text
                  style={[
                    styles.timestamp,
                    {
                      color: isUser ? 'rgba(9,11,14,0.65)' : colors.textMuted,
                    },
                  ]}>
                  {item.timestamp}
                </Text>
              </View>

              {!isUser && item.suggestions && item.suggestions.length > 0 ? (
                <View style={styles.inlineSuggestions}>
                  {item.suggestions.map(sugg => (
                    <TouchableOpacity
                      key={sugg}
                      onPress={() => handleSend(sugg)}
                      style={[
                        styles.suggPill,
                        {
                          backgroundColor: colors.surfaceElevated,
                          borderColor: colors.border,
                        },
                      ]}>
                      <Text style={[styles.suggText, { color: colors.textPrimary }]}>
                        {sugg}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              ) : null}
            </View>
          );
        }}
        ListFooterComponent={
          isAITyping ? (
            <View style={[styles.typingBubble, { backgroundColor: colors.surface, borderColor: colors.borderSubtle }]}>
              <Text style={[typography.caption, { color: colors.primary }]}>
                VITALFIT AI is analyzing your training & nutrition context...
              </Text>
            </View>
          ) : undefined
        }
      />

      {/* Quick Prompts Row */}
      <View style={styles.quickBar}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.quickScroll}>
          {SUGGESTED_COACH_PROMPTS.map(prompt => (
            <TouchableOpacity
              key={prompt}
              onPress={() => handleSend(prompt)}
              style={[
                styles.quickChip,
                { backgroundColor: colors.surfaceElevated, borderColor: colors.borderSubtle },
              ]}>
              <Text style={[styles.quickChipText, { color: colors.textSecondary }]}>
                {prompt}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Input Composer */}
      <View
        style={[
          styles.composer,
          { backgroundColor: colors.surface, borderTopColor: colors.borderSubtle },
        ]}>
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Ask your AI Coach anything..."
          placeholderTextColor={colors.textMuted}
          onSubmitEditing={() => handleSend()}
          returnKeyType="send"
          style={[
            styles.textInput,
            {
              backgroundColor: colors.surfaceElevated,
              color: colors.textPrimary,
              borderColor: colors.border,
              borderRadius: radius.md,
            },
          ]}
        />
        <TouchableOpacity
          onPress={() => handleSend()}
          disabled={!input.trim() || isAITyping}
          style={[
            styles.sendBtn,
            {
              backgroundColor:
                input.trim() && !isAITyping ? colors.primary : colors.surfaceHighlight,
            },
          ]}>
          <Send
            size={18}
            color={input.trim() && !isAITyping ? colors.primaryText : colors.textMuted}
          />
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  coachIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disclaimer: { fontSize: 11, marginTop: 2 },
  resetBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardsStripWrap: { paddingVertical: 10 },
  cardsStrip: { paddingHorizontal: 16, gap: 10 },
  insightCard: { width: 224, padding: 12, borderWidth: 1 },
  cardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  cardSummary: { fontSize: 12, lineHeight: 16, marginTop: 4 },
  cardAction: { fontSize: 12, fontWeight: '700', marginTop: 8 },
  messagesList: { paddingHorizontal: 16, paddingBottom: 12 },
  bubbleWrap: { marginBottom: 14, maxWidth: '88%' },
  bubbleWrapUser: { alignSelf: 'flex-end' },
  bubbleWrapAI: { alignSelf: 'flex-start' },
  bubble: { padding: 13, borderWidth: 1 },
  bubbleText: { fontSize: 14, lineHeight: 20, fontWeight: '500' },
  workoutChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  workoutChipText: { fontSize: 12, fontWeight: '700' },
  timestamp: { fontSize: 10, marginTop: 6, textAlign: 'right' },
  inlineSuggestions: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 8 },
  suggPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    borderWidth: 1,
  },
  suggText: { fontSize: 12, fontWeight: '600' },
  typingBubble: {
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    alignSelf: 'flex-start',
    marginBottom: 8,
  },
  quickBar: { paddingVertical: 6 },
  quickScroll: { paddingHorizontal: 16, gap: 8 },
  quickChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  quickChipText: { fontSize: 12, fontWeight: '600' },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: 1,
    gap: 10,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
