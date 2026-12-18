#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>

// Convert the wider sum to a byte and expose the carry separately.
int main(void) {
    puts("[");
    for (unsigned a=0; a<256; ++a) {
        uint16_t sum = (uint16_t)(a+1);
        uint8_t low = (uint8_t)sum;
        printf("[%u,%u,%u]%s\n",a,(unsigned)low,(unsigned)(sum>>8),a==255?"":",");
    }
    puts("]");
    return 0;
}
