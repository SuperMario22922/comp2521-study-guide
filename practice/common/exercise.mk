CC = clang
CFLAGS = -Wall -Wvla -Werror -gdwarf-4
AUTOTEST_BINARY = test-exercise

.PHONY: test build-exercise

test:
	./autotest

build-exercise:
	$(CC) $(CPPFLAGS) $(CFLAGS) $(AUTOTEST_FLAGS) $(LDFLAGS) -o "$(AUTOTEST_BINARY)" test.c exercise.c $(SUPPORT) $(LDLIBS)
