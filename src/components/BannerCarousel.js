import React, { useState, useRef, useEffect } from 'react';
import {
    View,
    Text,
    Image,
    StyleSheet,
    Dimensions,
    FlatList,
    Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES, FONTS } from '../constants/theme';
import { MOCK_BANNERS } from '../data/mockData';

const { width } = Dimensions.get('window');
const BANNER_WIDTH = width - 40;

const BannerCarousel = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const flatListRef = useRef(null);
    const scrollX = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const timer = setInterval(() => {
            const nextIndex = (activeIndex + 1) % MOCK_BANNERS.length;
            flatListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
            setActiveIndex(nextIndex);
        }, 4000);
        return () => clearInterval(timer);
    }, [activeIndex]);

    const onViewRef = useRef(({ viewableItems }) => {
        if (viewableItems.length > 0) {
            setActiveIndex(viewableItems[0].index || 0);
        }
    });

    const renderBanner = ({ item }) => (
        <View style={styles.bannerContainer}>
            <Image source={{ uri: item.image }} style={styles.bannerImage} />
            <LinearGradient
                colors={['transparent', 'rgba(0,0,0,0.8)']}
                style={styles.bannerGradient}
            >
                <View style={styles.bannerContent}>
                    <View style={[styles.bannerTag, { backgroundColor: item.color }]}>
                        <Text style={styles.bannerTagText}>NEW</Text>
                    </View>
                    <Text style={styles.bannerTitle}>{item.title}</Text>
                    <Text style={styles.bannerSubtitle}>{item.subtitle}</Text>
                </View>
            </LinearGradient>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                ref={flatListRef}
                data={MOCK_BANNERS}
                renderItem={renderBanner}
                keyExtractor={item => item.id}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                snapToInterval={BANNER_WIDTH + 16}
                decelerationRate="fast"
                contentContainerStyle={{ paddingHorizontal: 20 }}
                onScroll={Animated.event(
                    [{ nativeEvent: { contentOffset: { x: scrollX } } }],
                    { useNativeDriver: false }
                )}
                onViewableItemsChanged={onViewRef.current}
                viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
                getItemLayout={(data, index) => ({
                    length: BANNER_WIDTH + 16,
                    offset: (BANNER_WIDTH + 16) * index,
                    index,
                })}
            />
            <View style={styles.pagination}>
                {MOCK_BANNERS.map((_, i) => (
                    <View
                        key={i}
                        style={[
                            styles.dot,
                            activeIndex === i && styles.activeDot,
                        ]}
                    />
                ))}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginTop: SIZES.lg,
    },
    bannerContainer: {
        width: BANNER_WIDTH,
        height: 190,
        borderRadius: SIZES.radiusXl,
        overflow: 'hidden',
        marginRight: 16,
    },
    bannerImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    bannerGradient: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'flex-end',
    },
    bannerContent: {
        padding: SIZES.lg,
    },
    bannerTag: {
        alignSelf: 'flex-start',
        paddingHorizontal: SIZES.md,
        paddingVertical: 4,
        borderRadius: SIZES.radiusFull,
        marginBottom: SIZES.sm,
    },
    bannerTagText: {
        color: COLORS.white,
        fontSize: SIZES.fontXs,
        ...FONTS.bold,
        letterSpacing: 1,
    },
    bannerTitle: {
        fontSize: SIZES.fontXxl,
        color: COLORS.white,
        ...FONTS.bold,
    },
    bannerSubtitle: {
        fontSize: SIZES.fontMd,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 2,
        ...FONTS.medium,
    },
    pagination: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: SIZES.md,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.border,
        marginHorizontal: 4,
    },
    activeDot: {
        width: 24,
        backgroundColor: COLORS.primary,
    },
});

export default BannerCarousel;
