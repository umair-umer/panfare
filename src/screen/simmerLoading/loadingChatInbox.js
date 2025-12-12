import {FlatList, View} from 'react-native';
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

export const LoadingChatInbox = () => {
  return (
    <View style={{flex: 1}}>
      <FlatList
        scrollEnabled={false}
        data={[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]}
        renderItem={({item}) => {
          return (
            <View style={{flex: 1}}>
              <SkeletonPlaceholder speed={1000} backgroundColor="#334157">
                <View
                  style={{
                    width: '90%',
                    height: 85,
                    borderRadius: 16,
                    alignSelf: 'center',
                    marginVertical: 5,
                  }}
                />
              </SkeletonPlaceholder>
              <View
                style={{
                  flexDirection: 'row',
                  position: 'absolute',
                  marginLeft: 15,
                  marginTop: 17,
                  alignItems: 'center',
                }}>
                <SkeletonPlaceholder speed={1000} backgroundColor="#212a3cdb">
                  <View
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 50,
                      marginLeft: 15,
                    }}
                  />
                </SkeletonPlaceholder>
                <View>
                  <SkeletonPlaceholder speed={1000} backgroundColor="#212a3cdb">
                    <View
                      style={{
                        height: 20,
                        width: 120,
                        marginTop: 10,
                        marginLeft: 10,
                        borderRadius: 3,
                      }}
                    />
                  </SkeletonPlaceholder>
                  <SkeletonPlaceholder speed={1000} backgroundColor="#212a3cdb">
                    <View
                      style={{
                        height: 15,
                        width: 200,
                        marginTop: 10,
                        marginLeft: 10,
                      }}
                    />
                  </SkeletonPlaceholder>
                </View>
              </View>
            </View>
          );
        }}
        // contentContainerStyle={{marginTop: 20}}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default LoadingChatInbox;
